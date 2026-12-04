import * as pagefind from 'pagefind';
const { index } = await pagefind.createIndex();
try {
  const added = await index.addDirectory({ path: 'dist' });
  if (added.errors?.length) throw new Error(added.errors.join('\n'));
  const written = await index.writeFiles({ outputPath: 'dist/pagefind' });
  if (written.errors?.length) throw new Error(written.errors.join('\n'));
  console.log('Pagefind search index generated.');
} finally {
  await pagefind.close();
}
