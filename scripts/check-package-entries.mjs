import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const packages = ['core', 'client', 'api'];
let failed = 0;

for (const name of packages) {
  const dir = path.resolve(import.meta.dirname, '..', 'packages', name);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  // Every export of the package: `.`, and subpaths such as `./server`.
  for (const [subpath, conditions] of Object.entries(manifest.exports)) {
    const label = `@sitecore-marketplace-sdk/${name}${subpath.slice(1)}`;
    // `import` is a string, or conditions with the types first and the file under `default`.
    const target = conditions.import;
    const specifier = typeof target === 'string' ? target : target.default;
    const file = path.resolve(dir, specifier);

    try {
      const loaded = await import(pathToFileURL(file).href);
      const keys = Object.keys(loaded);
      console.log('PASS import', label);
      console.log(' ', file);
      console.log(' ', keys.slice(0, 6).join(', ') || '(no keys)');
    } catch (error) {
      failed += 1;
      console.log('FAIL import', label);
      console.log(' ', file);
      console.log(' ', error.message.split('\n')[0]);
    }
  }
}

process.exit(failed === 0 ? 0 : 1);
