const fs = require('fs');
const path = require('path');

const packages = ['core', 'client', 'api'];
let failed = 0;

for (const name of packages) {
  const dir = path.resolve(__dirname, '..', 'packages', name);
  const label = `@sitecore-marketplace-sdk/${name}`;
  let resolved;
  try {
    resolved = require.resolve(dir);
  } catch (error) {
    failed += 1;
    console.log('FAIL require', label);
    console.log(' ', error.message.split('\n')[0]);
    continue;
  }

  try {
    const loaded = require(dir);
    const keys = Object.keys(loaded);
    console.log('PASS require', label);
    console.log(' ', resolved);
    console.log(' ', keys.slice(0, 6).join(', ') || '(no keys)');
  } catch (error) {
    failed += 1;
    console.log('FAIL require', label);
    console.log(' ', resolved);
    console.log(' ', error.message.split('\n')[0]);
  }

  // The subpath exports, such as `./server`, by the file their `require` condition names.
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  for (const [subpath, conditions] of Object.entries(manifest.exports)) {
    if (subpath === '.') continue;
    const target = conditions.require;
    const file = path.resolve(dir, typeof target === 'string' ? target : target.default);
    try {
      const keys = Object.keys(require(file));
      console.log('PASS require', label + subpath.slice(1));
      console.log(' ', file);
      console.log(' ', keys.slice(0, 6).join(', ') || '(no keys)');
    } catch (error) {
      failed += 1;
      console.log('FAIL require', label + subpath.slice(1));
      console.log(' ', file);
      console.log(' ', error.message.split('\n')[0]);
    }
  }
}

process.exit(failed === 0 ? 0 : 1);
