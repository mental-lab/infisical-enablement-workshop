# Module 5: Agent Vault — Credential Brokering for AI Agents

## The Problem

Giving an AI agent an API key (Anthropic, OpenAI, GitHub, Stripe, database, etc.) means the agent can leak it via prompt injection, logging, or a compromised sandbox. Traditional secrets managers put the real secret into the agent's environment.

## The Solution: Agent Vault

Agent Vault is a **credential proxy**:

1. You store the real credentials once in Infisical (as Services).
2. You define **Access Bundles** (what an agent is allowed to call).
3. An orchestrator creates a short-lived **Session** for each agent run.
4. The agent receives only a session token.
5. All outbound HTTP / MCP / DB / SSH traffic goes through the Agent Vault **proxy**, which attaches the real credential and enforces the allowed methods/paths/tools.

The agent **never sees the real secret**.

## Key Concepts

| Concept | Description |
|---------|-------------|
| Service | An external API/MCP/DB + its real credential |
| Access Bundle | A reusable set of Services an agent type may use |
| Session | Time-bound grant created for one agent run |
| Proxy | The component that injects credentials on the way out |

## Quick Demo Flow (conceptual)

1. In Infisical → Agent Vault → create a Service for `api.github.com` with a GitHub token.
2. Create an Access Bundle called `on-call-agent` that includes that Service (with path/method filters if desired).
3. Run the proxy (Docker or binary).
4. From an orchestrator (or script), create a session and start the agent with `HTTPS_PROXY` pointing at the proxy and only the session token.

## Buyer Talking Points

- Solves the #1 emerging risk with AI agents: credential theft via prompt injection.
- Works with any agent that respects `HTTPS_PROXY` (Claude Code, custom agents, OpenClaw, Hermes, etc.).
- Full audit trail of every request the agent makes.
- On-behalf-of user sessions possible.
- Open source + available in Infisical Cloud.

Official docs: https://infisical.com/docs/documentation/platform/agent-vault/overview

## Next Steps for a Live Demo

- Follow the official quickstart to stand up the proxy.
- Use a coding agent (Claude Code / Cursor) pointed at the proxy.
- Show that the agent can call GitHub / Anthropic but the real keys never appear in the agent's environment or logs.
