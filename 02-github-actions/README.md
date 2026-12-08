# Module 3: GitHub Actions (OIDC — no stored secrets)

## Goal
Fetch secrets from Infisical at runtime inside a GitHub Actions workflow using OIDC. No long-lived client secrets stored in GitHub.

## Setup in Infisical

1. Go to your project → Access Control → Machine Identities.
2. Create a new Machine Identity.
3. Choose **OIDC Auth**.
4. Set:
   - Issuer: `https://token.actions.githubusercontent.com`
   - Audience: `https://github.com/<your-org>/<your-repo>` (or a custom audience)
   - Bound claims (recommended): `repository`, `ref`, etc.
5. Note the **Identity ID**.

## Workflow Example

See `.github/workflows/infisical-demo.yml`.

Key points:
- `permissions: id-token: write` is required for OIDC.
- The action is `Infisical/secrets-action`.
- Identity ID is **not** a secret — it can live in the workflow or as a variable.

## Buyer Talking Points

- Eliminates the need to copy secrets into GitHub Secrets.
- Machine identity is scoped and auditable.
- Works with Infisical Cloud or self-hosted.
- Supports AWS IAM and Universal Auth as alternatives.

Official docs: https://infisical.com/docs/integrations/cicd/githubactions
