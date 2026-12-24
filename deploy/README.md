# Static site deployment

GitHub Actions builds the site and Coolify deploys it. The Raspberry Pi never
compiles this repository and nothing on it polls for updates.

1. A push to `main` runs `.github/workflows/publish-static-site.yml`. It builds
   Astro and only the talks affected by the change, on top of the previous
   `site-*` GitHub Release.
2. `scripts/prepare-image.ts` turns the result into `ghcr.io/mrlesk/mrlesk.com`,
   an Nginx image with one layer per talk. A deployment downloads only the
   layers that changed.
3. The workflow commits a one-line `Dockerfile`, pinned to that image's digest,
   to the `deploy` branch. This happens last, so Coolify never sees a version
   that is not ready.
4. GitHub notifies Coolify about the push to `deploy`. Coolify starts the new
   container, waits for its health check, and then removes the old one.

Do not edit the `deploy` branch or merge it into `main`.

## Coolify application settings

| Setting | Value |
| --- | --- |
| Repository / branch | `MrLesk/mrlesk.com` / `deploy` |
| Build pack | Dockerfile |
| Base directory / Dockerfile location | `/` / `/Dockerfile` |
| Domain | `https://mrlesk.com` |
| Ports exposes | `80` |
| Port mappings | empty; a mapping disables rolling updates |
| Auto deploy | on |

The GitHub repository needs a webhook for `push` events that points to
`https://pi.mrlesk.com/webhooks/source/github/events/manual`, with content type
`application/json` and the secret from the application's **Webhooks** page.

The Cloudflare tunnel must send `mrlesk.com` to Coolify's proxy
(`https://localhost:443`), like the other `mrlesk.com` subdomains. The container
package on GitHub must be public, because the Pi pulls it without credentials.

## Add another talk

Add one entry to the end of `deploy/talks.json`. `source` is the talk directory,
`target` is its public directory, `base` is its URL with leading and trailing
slashes, and `watch` lists shared theme directories that should rebuild it.
Changing the manifest intentionally causes one complete release build. Adding
the entry at the end keeps the existing talk layers reusable.

## Roll back

Use **Rollback** in the Coolify application to return to an image that is still
on the Pi. For an older version, revert the commit on the `deploy` branch.
