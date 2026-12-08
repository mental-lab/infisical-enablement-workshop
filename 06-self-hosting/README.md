# Module: Self-Hosted Infisical (Docker Compose)

Spin up a full Infisical instance locally for demos, POCs, or offline workshops.

## Quick Start

```bash
cd 06-self-hosting
cp .env.example .env
# Edit .env — at minimum replace ENCRYPTION_KEY, AUTH_SECRET, and the Postgres password
# Generate keys:
#   openssl rand -hex 16          # for ENCRYPTION_KEY
#   openssl rand -base64 32       # for AUTH_SECRET

docker compose up -d
```

Open http://localhost:8080 and create your first account.

## What runs

- **Infisical backend** (port 8080)
- **PostgreSQL 14**
- **Redis 7**

This matches the official recommended single-host setup.

## Notes for buyers / demos

- This is suitable for evaluation, development, and small teams.
- For production HA you would use the Helm chart or cloud.
- Core features are fully available. Some enterprise features (advanced rotation, SCIM, etc.) require a license key even when self-hosted.
- Always pin the image tag instead of `latest` for reproducible demos.

Official docs: https://infisical.com/docs/self-hosting/deployment-options/docker-compose
