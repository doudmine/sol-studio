# Project notes for coding agents

## Live deployment

The live site is the Cloudflare Worker `sol-material` at `https://sol-material.driss-oudmine.workers.dev`.

- **Pushing to GitHub does not deploy.** There is no CI/CD workflow; live only updates when `yarn deploy:cloudflare` is run.
- After making code changes intended for live, run:
  ```bash
  nvm use 22.23.4   # system Node 18 is too old for Vite 8
  yarn typecheck
  yarn deploy:cloudflare
  ```
- `wrangler.jsonc` must be kept in sync with the installed Wrangler's observability schema; check `yarn deploy:cloudflare:dry` first if Wrangler prints a config warning.
- Storefront API secrets are already set on the deployed Worker (`PRIVATE_STOREFRONT_API_TOKEN`, `PUBLIC_STOREFRONT_API_TOKEN`) and in `.dev.vars` for local workerd testing — never commit them.
