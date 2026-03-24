const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      args[key] = 'true';
      continue;
    }
    args[key] = next;
    i += 1;
  }
  return args;
}

function readJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function normalizeSuiteTitles(titles) {
  return titles.filter((title) => title && !/\.spec\.[cm]?[jt]sx?$/i.test(title));
}

function collectTestsFromSuite(suite, titlePath, bucket) {
  const nextTitlePath = suite.title ? [...titlePath, suite.title] : titlePath;

  if (Array.isArray(suite.specs)) {
    for (const spec of suite.specs) {
      const ancestors = normalizeSuiteTitles(nextTitlePath);
      const fullTitle = [...ancestors, spec.title].filter(Boolean).join(' > ');

      for (const test of spec.tests || []) {
        const results = Array.isArray(test.results) ? test.results : [];
        const finalResult = results[results.length - 1] || { status: 'skipped' };
        const attemptStatuses = results.map((result) => result.status);
        const hasNonPassAttempt = attemptStatuses.some((status) => !['passed', 'skipped'].includes(status));

        let outcome = finalResult.status || 'skipped';
        if (outcome === 'passed' && hasNonPassAttempt) outcome = 'flaky';
        if (['interrupted', 'timedOut'].includes(outcome)) outcome = 'failed';

        bucket.push({
          file: spec.file,
          line: spec.line,
          fullTitle,
          selector: `${spec.file} :: ${fullTitle}`,
          projectName: test.projectName || test.projectId || 'unknown',
          finalStatus: outcome,
          attemptStatuses,
        });
      }
    }
  }

  if (Array.isArray(suite.suites)) {
    for (const child of suite.suites) collectTestsFromSuite(child, nextTitlePath, bucket);
  }
}

function collectTests(resultsJson) {
  const tests = [];
  for (const suite of resultsJson.suites || []) collectTestsFromSuite(suite, [], tests);
  return tests;
}

function writeOutput(name, value) {
  if (!process.env.GITHUB_OUTPUT) return;
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${value}\n`, 'utf8');
}

const args = parseArgs(process.argv.slice(2));
const runDir = path.resolve(args['run-dir'] || process.env.RUN_DIR || process.env.PW_RUN_DIR || '');
const label = args.label || 'Playwright Run';

if (!runDir) throw new Error('build-run-summary: --run-dir or RUN_DIR is required.');
const resultsJson = readJson(path.join(runDir, 'results.json'), null);
if (!resultsJson) throw new Error(`build-run-summary: results.json not found under ${runDir}`);

const tests = collectTests(resultsJson);
const totals = {
  total: tests.length,
  passed: tests.filter((test) => test.finalStatus === 'passed').length,
  failed: tests.filter((test) => test.finalStatus === 'failed').length,
  skipped: tests.filter((test) => test.finalStatus === 'skipped').length,
  flaky: tests.filter((test) => test.finalStatus === 'flaky').length,
};

const markdownLines = [
  `### ${label} Summary`,
  `- Total: ${totals.total}`,
  `- Passed: ${totals.passed}`,
  `- Failed: ${totals.failed}`,
  `- Skipped: ${totals.skipped}`,
  `- Flaky: ${totals.flaky}`,
];

fs.writeFileSync(path.join(runDir, 'summary.txt'), `${markdownLines.join('\n').replace(/^- /gm, '')}\n`, 'utf8');
fs.writeFileSync(path.join(runDir, 'summary.md'), `${markdownLines.join('\n')}\n`, 'utf8');
writeOutput('total', totals.total);
writeOutput('passed', totals.passed);
writeOutput('failed', totals.failed);
writeOutput('skipped', totals.skipped);
writeOutput('flaky', totals.flaky);

console.log(markdownLines.join('\n'));
