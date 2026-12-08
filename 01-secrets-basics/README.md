# Module 1: Secrets Basics + CLI

## Goal
Replace scattered `.env` files with a single source of truth and inject secrets at runtime.

## Steps

1. Create a project in Infisical Cloud (or self-hosted).
2. Create environments: `dev`, `staging`, `prod`.
3. Add secrets in the `dev` environment:
   - `DATABASE_URL` = `postgres://user:pass@localhost:5432/app`
   - `API_KEY` = `sk_live_demo_123`
   - `NODE_ENV` = `development`

4. Install the CLI:
   ```bash
   # macOS
   brew install infisical/get-cli/infisical

   # or npm
   npm install -g @infisical/cli
   ```

5. Login and link the project:
   ```bash
   infisical login
   infisical init   # in the project directory
   ```

6. Run any command with secrets injected:
   ```bash
   infisical run --env=dev -- node app.js
   # or
   infisical run -- npm start
   ```

## Sample App

See `sample-app/` for a minimal Node.js example that reads `process.env.DATABASE_URL` and `process.env.API_KEY`.

## Buyer Talking Points

- Developers never commit secrets again.
- One place to rotate a key → it updates everywhere (local, CI, prod).
- Works with any language/runtime — just wrap the start command.
