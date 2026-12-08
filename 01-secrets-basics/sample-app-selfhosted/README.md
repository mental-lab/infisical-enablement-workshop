# Sample App Against Self-Hosted Infisical

This is the same minimal Node.js app from the parent folder, configured to work against the local Docker Compose stack in `06-self-hosting/`.

## Prerequisites

1. Start the self-hosted stack:
   ```bash
   cd ../../06-self-hosting
   cp .env.example .env
   # Edit .env with real keys and password
   docker compose up -d
   ```
2. Open http://localhost:8080, create an account, create a project, and add some secrets (e.g. `DATABASE_URL`, `API_KEY`).

## Run the sample

```bash
# From this directory
infisical login --domain http://localhost:8080
infisical init   # select the project you just created

# Inject secrets and run
infisical run --domain http://localhost:8080 --env=dev -- node index.js
```

Or use the script in `package.json`:

```bash
npm run start:selfhosted
```

## Notes

- The CLI must be pointed at the self-hosted instance with `--domain` or `INFISICAL_API_URL`.
- After `infisical init` you get a `.infisical.yaml` that remembers the project.
- This demonstrates the exact same developer workflow as Infisical Cloud, just against your own instance.
