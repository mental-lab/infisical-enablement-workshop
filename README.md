# Infisical Enablement Workshop

Hands-on workshop and demo materials for **Infisical** — the open-source platform for secrets management, certificates, privileged access, and **AI agent credential brokering**.

Perfect for sales engineers, solutions architects, and potential buyers evaluating Infisical.

## Why this workshop?

Infisical stands out because of:
- Excellent developer experience (CLI, UI, SDKs)
- True open-source core + self-hosting
- Strong Kubernetes and CI/CD integrations
- **Agent Vault** — the modern way to give AI agents access without ever exposing real credentials

## Prerequisites

- Infisical Cloud account (free tier is enough) **or** a self-hosted instance
- Infisical CLI installed (`brew install infisical/get-cli/infisical` or see [docs](https://infisical.com/docs/cli/overview))
- Docker (for local demos)
- Optional: Kubernetes cluster (kind, minikube, or cloud) for the operator demo
- Optional: GitHub repository for the Actions demo

## Workshop Agenda (60–90 minutes)

| Module | Time | What you'll see |
|--------|------|-----------------|
| 1. Secrets Basics + CLI | 15 min | Centralize secrets, inject into local app |
| 2. Multi-environment | 10 min | Dev / Staging / Prod scoping |
| 3. GitHub Actions | 15 min | Fetch secrets at runtime via OIDC (no stored secrets) |
| 4. Kubernetes Operator | 15 min | Sync Infisical → native K8s Secrets |
| 5. Agent Vault | 20 min | AI agents call APIs without ever seeing credentials |
| 6. Dynamic Secrets / Rotation | 10 min | Short-lived DB credentials |
| Self-hosting (optional) | 10 min | Spin up full stack with Docker Compose |
| Q&A / Deep dive | remaining | |

## Top Use Cases Covered

1. **Local development** — Replace `.env` files with `infisical run -- npm start`
2. **CI/CD** — GitHub Actions with OIDC machine identity
3. **Kubernetes** — Operator that keeps K8s Secrets in sync
4. **AI Agents (Agent Vault)** — Credential proxy so agents never hold real secrets
5. **Dynamic secrets & rotation** — Short-lived database credentials
6. **Self-hosting** — Full Docker Compose stack

## Directory Structure

```
01-secrets-basics/          # Simple app + CLI injection
02-github-actions/          # Example workflow with Infisical Secrets Action
03-kubernetes/              # Operator CRD examples
04-agent-vault/             # Agent Vault concepts + sample setup
05-dynamic-secrets/         # Rotation & dynamic DB credentials
06-self-hosting/            # Docker Compose for local Infisical
docs/                       # Agenda, buyer talking points, gaps & objections
```

## Getting Started

1. Sign up at [app.infisical.com](https://app.infisical.com) **or** run the self-hosted stack in `06-self-hosting/`
2. Create a project and add a few secrets (e.g. `DATABASE_URL`, `API_KEY`)
3. Follow the modules in order

## Resources

- Official docs: https://infisical.com/docs
- Quickstarts: https://infisical.com/docs/documentation/getting-started/quickstarts
- Agent Vault: https://infisical.com/docs/documentation/platform/agent-vault/overview
- Kubernetes Operator: https://infisical.com/docs/integrations/platforms/kubernetes
- GitHub Actions: https://infisical.com/docs/integrations/cicd/githubactions
- Self-hosting: https://infisical.com/docs/self-hosting/deployment-options/docker-compose

---

Built as an enablement resource for teams evaluating Infisical. Feedback and PRs welcome.
