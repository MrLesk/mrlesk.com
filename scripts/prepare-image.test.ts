import { afterEach, describe, expect, test } from 'bun:test';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { prepareImage, renderDockerfile } from './prepare-image';
import type { ReleaseManifest } from './release-plan';

const manifest = JSON.parse(
  readFileSync(join(import.meta.dir, '../deploy/talks.json'), 'utf8'),
) as ReleaseManifest;
const temporaryDirectories: string[] = [];

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

function write(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

describe('renderDockerfile', () => {
  test('gives every talk its own layer in manifest order, with the site last', () => {
    const copies = renderDockerfile(manifest)
      .split('\n')
      .filter((line) => line.startsWith('COPY '));

    expect(copies).toEqual([
      'COPY --link nginx.conf /etc/nginx/conf.d/default.conf',
      ...manifest.talks.map(({ target }) => `COPY --link ${target}/ /srv/site/${target}/`),
      'COPY --link site/ /srv/site/',
    ]);
  });

  test('rejects a target that could inject Dockerfile instructions', () => {
    const [talk] = manifest.talks;
    const target = 'talks/demo/deck\nRUN id';
    expect(() =>
      renderDockerfile({ ...manifest, talks: [{ ...talk, target, base: `/${target}/` }] }),
    ).toThrow('Invalid talk target');
  });
});

describe('prepareImage', () => {
  test('separates decks and keeps every other file with the site', () => {
    const root = mkdtempSync(join(tmpdir(), 'mrlesk-image-'));
    temporaryDirectories.push(root);
    const release = join(root, 'release');
    const output = join(root, 'image');
    const nginxConfig = join(root, 'nginx.conf');

    write(nginxConfig, 'server {}');
    write(join(release, 'index.html'), 'home');
    write(join(release, '.release.json'), '{}');
    write(join(release, 'talks/index.html'), 'talk list');
    write(join(release, 'talks/event-logo.svg'), 'logo');
    for (const { id, target } of manifest.talks) write(join(release, target, 'index.html'), id);

    prepareImage({ manifest, releaseDirectory: release, nginxConfig, outputDirectory: output });

    expect(readFileSync(join(output, 'site/index.html'), 'utf8')).toBe('home');
    expect(readFileSync(join(output, 'site/talks/index.html'), 'utf8')).toBe('talk list');
    expect(readFileSync(join(output, 'site/talks/event-logo.svg'), 'utf8')).toBe('logo');
    expect(existsSync(join(output, 'site/.release.json'))).toBe(true);
    for (const { id, target } of manifest.talks) {
      expect(readFileSync(join(output, target, 'index.html'), 'utf8')).toBe(id);
      expect(existsSync(join(output, 'site', target))).toBe(false);
    }
    expect(readFileSync(join(output, 'Dockerfile'), 'utf8')).toBe(renderDockerfile(manifest));
    expect(readFileSync(join(output, 'nginx.conf'), 'utf8')).toBe('server {}');
  });
});
