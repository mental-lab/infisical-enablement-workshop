# Gaps, Limitations & Common Objections

Honest enablement notes for sales engineers and solution architects evaluating or presenting Infisical.

## Pricing Model (Biggest Source of Friction)

- **Per-identity billing** (humans + machines). CI runners, Kubernetes operators, service accounts, and apps all count as identities.
- Free tier: 5 identities. Upgrading to Pro charges **every** identity (the free ones do not carry over).
- Pro ~$20–23 / identity / month; Advanced roughly doubles that and unlocks dynamic secrets + full rotation.
- Doppler bills only human seats; machines are free. This is the most common cost objection.
- Self-hosted core is free (MIT), but many advanced features still require a commercial license key.

**Response angles**:
- Count carefully — many teams stay under 5 longer than expected.
- Self-host for data residency / compliance without the per-identity cloud bill.
- Agent Vault and developer experience are differentiators that Doppler does not match.

## Feature Gaps vs Competitors

| Area | Infisical | Notes / Gaps |
|------|-----------|--------------|
| Dynamic secrets | Advanced plan+ | Vault has broader engine coverage and is more mature |
| Secret-level RBAC | Project/env level | Vault supports finer-grained policies |
| SCIM / LDAP / advanced approvals | Enterprise | Common enterprise ask |
| High-scale operational maturity | Growing | Vault still preferred for very large, complex infra |
| Audit log retention | Plan-dependent | Free has limited/no long retention |
| Agent credential brokering | Strong (Agent Vault) | Unique advantage; competitors mostly just inject secrets |

## Self-Hosting Considerations

- Easy with Docker Compose or Helm.
- You own ops: backups, upgrades, HA, monitoring, unsealing-equivalent concerns (encryption keys).
- Some features remain license-gated even when self-hosted.
- Good for regulated industries or air-gapped environments.

## Other Common Objections

1. **"We already have Vault"** → Infisical is better DX for application secrets and AI agents. Many teams run both (Vault for deep infra, Infisical for apps + agents).
2. **"Is it really open source?"** → Core is MIT. Enterprise features live in `ee/` and need a license for production use.
3. **"Per-identity pricing will explode"** → Model the actual identity count. Offer self-host or show how many teams stay on Free/Pro longer than expected.
4. **"We need dynamic DB credentials today"** → Available on Advanced. Position as simpler than Vault for most teams.
5. **"Agent Vault is new"** → True, but it is the only mature credential-proxy approach for AI agents. Strong differentiator in 2026.

## Strengths to Lean Into

- Best-in-class developer experience (CLI, UI, `infisical run`).
- True open-source core + self-host option.
- Agent Vault (agents never see real secrets).
- Strong Kubernetes Operator and GitHub Actions (OIDC) story.
- Growing enterprise traction (Airbus, VW, Hugging Face, etc.).

Use this document in workshop prep or objection-handling sections.
