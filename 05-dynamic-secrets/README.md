# Module 6: Dynamic Secrets & Rotation

## Goal
Move from long-lived database passwords to short-lived, automatically rotated credentials.

## What Infisical Provides

- **Secret Rotation**: Scheduled rotation of existing credentials (e.g. PostgreSQL user password) with zero-downtime overlap.
- **Dynamic Secrets**: On-demand generation of a unique credential that expires after a TTL. The credential is created in the target system (Postgres, MySQL, AWS IAM, etc.) and revoked when the lease ends.

## Typical Flow (Dynamic Postgres)

1. Configure a Dynamic Secret in Infisical pointing at your Postgres instance (admin credentials stored securely).
2. Application or CI requests a credential via CLI, SDK, or Operator.
3. Infisical creates a temporary Postgres user with the requested privileges.
4. Application uses it for the duration of the lease.
5. Credential is automatically dropped when the lease expires.

## Buyer Talking Points

- Dramatically reduces the blast radius of a leaked database credential.
- No more "rotate the password and update 15 places".
- Available on Advanced plan and above (and self-hosted with license).
- Complements Agent Vault (agents can request short-lived DB access through PAM or dynamic secrets).

Docs: https://infisical.com/docs/documentation/platform/secrets-management/dynamic-secrets
