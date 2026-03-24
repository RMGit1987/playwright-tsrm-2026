export function buildUniqueEmail(prefix = 'portfolio') {
  const stamp = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  return `${prefix}.${stamp}@example.com`;
}

export function buildUniqueUsername(prefix = 'portfolioUser') {
  const stamp = `${Date.now()}`.slice(-8);
  return `${prefix}${stamp}`;
}
