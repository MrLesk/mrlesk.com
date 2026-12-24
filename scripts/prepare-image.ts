import { copyFileSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { validateManifest, type ReleaseManifest } from './release-plan';

/**
 * Every talk gets its own layer, so a server that already has the previous image
 * downloads only the talks that changed. The site changes most often, so it goes last.
 */
export function renderDockerfile(manifest: ReleaseManifest): string {
  validateManifest(manifest);

  return [
    '# syntax=docker/dockerfile:1',
    'FROM nginx:1.31.9-alpine',
    'COPY --link nginx.conf /etc/nginx/conf.d/default.conf',
    ...manifest.talks.map(({ target }) => `COPY --link ${target}/ /srv/site/${target}/`),
    'COPY --link site/ /srv/site/',
    'EXPOSE 80',
    '',
  ].join('\n');
}

/** Turns an assembled release into a Docker build context. The release directory is moved, not copied. */
export function prepareImage(options: {
  manifest: ReleaseManifest;
  releaseDirectory: string;
  nginxConfig: string;
  outputDirectory: string;
}): void {
  const { manifest, releaseDirectory, nginxConfig, outputDirectory } = options;
  const dockerfile = renderDockerfile(manifest);
  const site = join(outputDirectory, 'site');

  mkdirSync(outputDirectory, { recursive: true });
  renameSync(releaseDirectory, site);

  // Only the decks move out. Astro also writes to talks/ (the listing page and
  // event logos), and those files must stay with the site.
  for (const { target } of manifest.talks) {
    mkdirSync(dirname(join(outputDirectory, target)), { recursive: true });
    renameSync(join(site, target), join(outputDirectory, target));
  }

  copyFileSync(nginxConfig, join(outputDirectory, 'nginx.conf'));
  writeFileSync(join(outputDirectory, 'Dockerfile'), dockerfile);
}

function argument(name: string, fallback: string): string {
  const index = process.argv.indexOf(name);
  return index === -1 ? fallback : (process.argv[index + 1] ?? fallback);
}

if (import.meta.main) {
  prepareImage({
    manifest: JSON.parse(
      readFileSync(argument('--manifest', 'deploy/talks.json'), 'utf8'),
    ) as ReleaseManifest,
    releaseDirectory: argument('--release', 'release'),
    nginxConfig: argument('--nginx-config', 'deploy/nginx.conf'),
    outputDirectory: argument('--output', 'image'),
  });
}
