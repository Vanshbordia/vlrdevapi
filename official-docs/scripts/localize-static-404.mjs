import { copyFile, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Cloudflare Pages picks the nearest `404.html` up the directory tree for a
 * missing path. A Next static export only writes the root `404.html`, so a
 * request such as `/es/docs/nope/` would otherwise get the default document.
 *
 * Each `[lang]/404/page.tsx` is exported as `<locale>/404/index.html`. Copy
 * those to `<locale>/404.html` so Pages serves a localized document with the
 * right `<html lang>` and metadata. Locales are discovered from the generated
 * HTML rather than duplicated from `lib/i18n.ts`; only documents whose html
 * language is not English are copied, leaving the root `404.html` alone.
 */
const outDir = 'out';
const entries = await readdir(outDir, { withFileTypes: true });
let copied = 0;

for (const entry of entries) {
  if (!entry.isDirectory()) continue;

  const source = join(outDir, entry.name, '404', 'index.html');
  const html = await readFile(source, 'utf8').catch(() => null);
  if (!html) continue;

  const lang = html.match(/<html[^>]*\blang="([^"]+)"/)?.[1];
  if (!lang || lang === 'en') continue;

  await copyFile(source, join(outDir, entry.name, '404.html'));
  copied += 1;
  console.log(`localized 404: /${entry.name}/404.html (lang="${lang}")`);
}

if (copied === 0) {
  throw new Error(
    `No localized 404 documents found under ${outDir}/ — check the [lang]/404 route.`,
  );
}
