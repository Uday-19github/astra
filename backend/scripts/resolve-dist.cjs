// Glob expansion of an absolute Windows path can treat parentheses as patterns.
const fs = require('node:fs');
const path = require('node:path');
const { prepareSingleFileReplaceTscAliasPaths } = require('tsc-alias');

async function resolveDist() {
  const replace = await prepareSingleFileReplaceTscAliasPaths();
  const dist = path.resolve(__dirname, '../dist');
  for (const name of fs.readdirSync(dist, { recursive: true })) {
    if (!name.endsWith('.js')) continue;
    const filePath = path.join(dist, name);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const result = replace({ filePath, fileContents });
    if (/require\(['"]@\//.test(result)) throw new Error('Unresolved alias in ' + name);
    if (result !== fileContents) fs.writeFileSync(filePath, result);
  }
}
resolveDist().catch(error => { console.error(error); process.exitCode = 1; });
