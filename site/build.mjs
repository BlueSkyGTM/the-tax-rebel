import { build } from 'esbuild'
import { copyFile, mkdir } from 'node:fs/promises'
await mkdir('dist', { recursive: true })
await build({
  entryPoints: ['src/app.js'],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  outfile: 'dist/app.js',
  minify: true,
  legalComments: 'eof',
})
for (const name of ['index.html', 'theme.css']) await copyFile('public/' + name, 'dist/' + name)
for (const family of ['source-serif-4', 'dm-sans']) {
  const base = 'node_modules/@fontsource-variable/' + family
  for (const style of family === 'dm-sans' ? ['normal'] : ['normal', 'italic']) {
    await copyFile(
      base + '/files/' + family + '-latin-wght-' + style + '.woff2',
      'dist/' + family + '-' + style + '.woff2',
    )
  }
  await copyFile(base + '/LICENSE', 'dist/' + family + '-LICENSE.txt')
}
await copyFile('node_modules/lucide/LICENSE', 'dist/lucide-LICENSE.txt')
