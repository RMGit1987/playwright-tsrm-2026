const fs = require('fs');
const path = require('path');

const runDir = path.resolve(process.argv[2] || process.env.RUN_DIR || process.env.PW_RUN_DIR || '');
if (!runDir) throw new Error('extract-failed-tests: run dir required');
const results = JSON.parse(fs.readFileSync(path.join(runDir, 'results.json'), 'utf8'));
const failed = [];

function visitSuite(suite, titles = []) {
  const nextTitles = suite.title ? [...titles, suite.title] : titles;
  for (const spec of suite.specs || []) {
    const specTitle = [...nextTitles, spec.title].filter(Boolean).join(' > ');
    for (const test of spec.tests || []) {
      const finalResult = (test.results || []).at(-1);
      if (!finalResult || !['failed', 'timedOut', 'interrupted'].includes(finalResult.status)) continue;
      failed.push(`[${test.projectName || test.projectId || 'unknown'}] > ${spec.file}:${spec.line || 1}:1 > ${specTitle}`);
    }
  }
  for (const child of suite.suites || []) visitSuite(child, nextTitles);
}

for (const suite of results.suites || []) visitSuite(suite);
const outFile = path.join(runDir, 'failed-tests.txt');
fs.writeFileSync(outFile, `${failed.join('\n')}${failed.length ? '\n' : ''}`, 'utf8');
console.log(`failed_test_count=${failed.length}`);
console.log(`failed_test_list_path=${outFile}`);
