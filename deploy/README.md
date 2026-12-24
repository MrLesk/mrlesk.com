# Static site deployment

GitHub Actions builds the site and Coolify deploys it. The Raspberry Pi never
compiles this repository and nothing on it polls for updates.

1. A push to `main` runs `.github/workflows/publish-static-site.yml`. It builds
   Astro and only the talks affected by the change, on top of the previous
   `site-*` GitHub Release.
2. `scripts/prepare-image.ts` turns the result into `ghcr.io/mrlesk/mrlesk.com`,
   an Nginx image with one layer per talk. A deployment downloads only the
   layers that changed.
3. The workflow writes `deploy/pi/docker-compose.yml`, pinned to that image's
   digest, to the `coolify` branch. This happens last, so Coolify never sees a
   version that is not ready.
4. Coolify deploys the `coolify` branch. It downloads the image first and then
   replaces the container, so the site is away for a few seconds.

Do not edit the `coolify` branch or merge it into `main`.

## Coolify application settings

The application uses the Docker Compose build pack with base directory
`/deploy/pi`, compose file `/docker-compose.yml`, and branch `coolify`.

The container package on GitHub must be public, because the Pi pulls it without
credentials. The container listens on `127.0.0.1:8321`, where the Cloudflare
tunnel sends `mrlesk.com`.

### Deploy automatically

Without this, press **Deploy** in Coolify after a build. To deploy on every
build, turn on auto deploy and add a GitHub webhook for `push` events that points
to `https://pi.mrlesk.com/webhooks/source/github/events/manual`, with content
type `application/json` and the secret from the application's **Webhooks** page.

## Add another talk

Add one entry to the end of `deploy/talks.json`. `source` is the talk directory,
`target` is its public directory, `base` is its URL with leading and trailing
slashes, and `watch` lists shared theme directories that should rebuild it.
Changing the manifest intentionally causes one complete release build. Adding
the entry at the end keeps the existing talk layers reusable.

## Roll back

Revert the latest commit on the `coolify` branch and deploy it in Coolify.
