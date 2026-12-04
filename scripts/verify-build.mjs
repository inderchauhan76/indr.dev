import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const files = await readdir(root, { recursive: true });
const htmlFiles = files.filter((f) => f.endsWith('.html'));
let links = 0;
for (const file of htmlFiles) {
  const html = await readFile(path.join(root, file), 'utf8');
  assert.match(
    html,
    /<html[^>]+data-theme="light"/,
    'Day mode must be the HTML default',
  );
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const relative = decodeURIComponent(href).replace(/^\//, '');
    const candidate = path.join(root, relative);
    assert.ok(candidate.startsWith(root), 'Link must remain inside output');
    let found = false;
    for (const target of [
      candidate,
      path.join(candidate, 'index.html'),
      `${candidate}.html`,
    ]) {
      try {
        if ((await stat(target)).isFile()) {
          found = true;
          break;
        }
      } catch {}
    }
    assert.ok(found, `Broken link in ${file}: ${href}`);
    links++;
  }
  if (file.startsWith(`articles${path.sep}`) || file.startsWith('articles/')) {
    const json = html.match(
      /<script type="application\/ld\+json">(.*?)<\/script>/s,
    )?.[1];
    assert.ok(json, `Article structured data missing in ${file}`);
    assert.equal(JSON.parse(json)['@type'], 'Article');
  }
}
for (const file of files.filter(
  (f) => f.startsWith('social') && f.endsWith('.png'),
)) {
  const png = await readFile(path.join(root, file));
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
}
assert.ok(
  files.some((f) => f.replace(/\\/g, '/') === 'pagefind/pagefind.js'),
  'Search index must be generated',
);
const rss = await readFile(path.join(root, 'rss.xml'), 'utf8');
assert.ok(
  !rss.includes('Your first technical article'),
  'Draft must not leak into RSS',
);
assert.ok(
  !rss.includes('Your AI architecture'),
  'Editorial demos must not be pushed into RSS',
);
assert.ok(
  !files.some((f) => f.includes('your-first-article')),
  'Draft page must not exist',
);
console.log(
  `Verified ${htmlFiles.length} pages, ${links} internal links, social image dimensions, structured data, draft exclusion and search output.`,
);
