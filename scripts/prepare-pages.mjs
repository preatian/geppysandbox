import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [site, published, input = '.'] = process.argv.slice(2);
if (!site || !published) throw new Error('Usage: prepare-pages.mjs SITE PUBLISHED_URL [BUILD_ROOT]');
const origin = new URL(published);
if (!origin.pathname.endsWith('/') || origin.search || origin.hash || origin.username || origin.password ||
    !(origin.protocol === 'https:' || (origin.protocol === 'http:' && origin.hostname === '127.0.0.1'))) {
  throw new Error('Expected an HTTPS site or a loopback preview directory');
}

const names = ['main.js', 'questions.js', 'quiz.js'];
const legacy = 'dist/src';
const marker = 'quiz-previous-release';
const entry = /src="\.\/(dist\/src|releases\/[a-f0-9]{64})\/main\.js"/g;
const previous = /<meta name="quiz-previous-release" content="(legacy|[a-f0-9]{64})">/g;
const nonce = randomUUID();

function identify(files) {
  const hash = createHash('sha256');
  for (const [i, name] of names.entries()) {
    hash.update(`${name}:${files[i].length}\n`);
    hash.update(files[i]);
  }
  return hash.digest('hex');
}

async function publishedFile(path, type) {
  const url = new URL(path, origin);
  url.searchParams.set('pages-rollover', nonce);
  const response = await fetch(url, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15_000) });
  if (!response.ok || !type.test(response.headers.get('content-type') ?? '')) {
    throw new Error(`Cannot retain ${path}: HTTP ${response.status} or unexpected content type`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length) throw new Error(`Cannot retain empty file ${path}`);
  return bytes;
}

async function writeSet(dir, files) {
  await mkdir(join(site, dir), { recursive: true });
  await Promise.all(names.map((name, i) => writeFile(join(site, dir, name), files[i], { flag: 'wx' })));
}

const [template, current, oldPage] = await Promise.all([
  readFile(join(input, 'index.html'), 'utf8'),
  Promise.all(names.map(name => readFile(join(input, legacy, name)))),
  publishedFile('index.html', /^text\/html\b/i),
]);
const id = identify(current);
const active = `releases/${id}`;
const html = oldPage.toString('utf8');
const oldEntries = [...html.matchAll(entry)];
const oldMarkers = [...html.matchAll(previous)];
const templateEntries = [...template.matchAll(entry)];
if (oldEntries.length !== 1 || templateEntries.length !== 1 || templateEntries[0][1] !== legacy ||
    !template.includes('</head>') || template.includes(marker)) throw new Error('Unexpected Pages entry');
const oldActive = oldEntries[0][1];
if (oldActive === legacy ? html.includes(marker) : oldMarkers.length !== 1) {
  throw new Error('Unexpected Pages release metadata');
}
const oldPrevious = oldMarkers[0]?.[1];
if (oldActive === `releases/${oldPrevious}`) throw new Error('Previous release matches the active release');
const retained = oldActive === active ? (oldPrevious === 'legacy' ? legacy : `releases/${oldPrevious}`) : oldActive;
const oldFiles = await Promise.all(names.map(name => publishedFile(`${retained}/${name}`, /^(?:text|application)\/(?:java|ecma)script\b/i)));
if (retained !== legacy && retained !== `releases/${identify(oldFiles)}`) throw new Error('Retained release digest does not match');
const retainedId = retained === legacy ? 'legacy' : retained.slice('releases/'.length);

await mkdir(site);
await writeSet(active, current);
await writeSet(retained, oldFiles);
await writeFile(join(site, 'index.html'), template
  .replace(entry, `src="./${active}/main.js"`)
  .replace('</head>', `  <meta name="${marker}" content="${retainedId}">\n</head>`), { flag: 'wx' });
