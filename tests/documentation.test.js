import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const releaseUrl = 'https://github.com/reena32/mycelium-manometer/releases/tag/cinematic-trailer-v1.0';
const downloadUrl = 'https://github.com/reena32/mycelium-manometer/releases/download/cinematic-trailer-v1.0/Mycelium-Manometer-Equilibrium-Cinematic-Subtitled-4K60.mp4';

function extractLinks(markdown) {
  return [...markdown.replace(/^```[\s\S]*?^```/gm, '').matchAll(/!?\[[^\]]*\]\((<[^>]+>|[^)]+)\)/g)]
    .map((match) => match[1].trim().replace(/^<|>$/g, '').split(/\s+/, 1)[0]);
}

test('README and handoff documentation reference existing local files', async () => {
  const documents = ['README.md', 'docs/SUBMISSION.md', 'docs/CINEMATIC_TRAILER.md', 'docs/RELEASE_NOTES.md'];
  const localTargets = [];

  for (const document of documents) {
    const documentPath = path.join(root, document);
    const markdown = await readFile(documentPath, 'utf8');
    for (const href of extractLinks(markdown)) {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) continue;
      const target = decodeURIComponent(href.split(/[?#]/, 1)[0]);
      if (!target) continue;

      const absolute = path.resolve(path.dirname(documentPath), target);
      const relative = path.relative(root, absolute);
      assert.ok(relative && !relative.startsWith(`..${path.sep}`) && relative !== '..', `${document}: local link escapes the repository: ${href}`);
      assert.ok((await stat(absolute)).isFile(), `${document}: missing local file ${href}`);
      localTargets.push(href);
    }
  }

  assert.ok(localTargets.length >= 10, 'expected the README and handoff to retain their local image and document links');
});

test('the official trailer page and download stay consistent across release documents', async () => {
  for (const document of ['README.md', 'docs/SUBMISSION.md', 'docs/CINEMATIC_TRAILER.md', 'docs/RELEASE_NOTES.md']) {
    const markdown = await readFile(path.join(root, document), 'utf8');
    assert.ok(markdown.includes(releaseUrl), `${document} must link the official trailer release`);
    assert.ok(markdown.includes(downloadUrl), `${document} must link the published subtitled 4K60 asset`);
  }
});
