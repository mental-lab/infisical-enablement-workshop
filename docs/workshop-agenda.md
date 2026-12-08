# Detailed Workshop Agenda

## 0. Intro (5 min)
- What problem are we solving? Secret sprawl + AI agent risk.
- Quick tour of Infisical Cloud UI.

## 1. Secrets Basics + CLI (15 min)
- Create project + environments
- Add secrets
- `infisical init` + `infisical run`
- Demo the sample app in `01-secrets-basics/`

## 2. Environments & Referencing (10 min)
- Show secret referencing (`${DEV_SECRET}`)
- Personal overrides
- Folders / paths

## 3. GitHub Actions OIDC (15 min)
- Create Machine Identity with OIDC
- Show the workflow in `02-github-actions/`
- Emphasize: no long-lived secrets in GitHub

## 4. Kubernetes Operator (15 min)
- Helm install (or show already installed)
- Apply the InfisicalSecret CRD
- `kubectl get secrets` and show values appear
- Optional: change a secret in Infisical and watch it sync

## 5. Agent Vault (20 min) — Star of the show
- Explain the problem with agents holding keys
- Walk through Services → Access Bundle → Session → Proxy
- Live or recorded demo of an agent calling an API without the key in its env
- Show audit logs

## 6. Dynamic Secrets (10 min)
- Show the UI for creating a dynamic Postgres secret
- Request a credential via CLI or API
- Explain lease + auto-revoke

## Close
- Self-hosting options
- Pricing overview (identities)
- Next steps / trial
- Q&A
