# Agent Vault Docker Proxy Demo

Conceptual + ready-to-adapt Docker Compose for running an Agent Vault proxy beside an agent container.

> **Note**: Full end-to-end requires an Infisical instance (Cloud or self-hosted) with Agent Vault configured (Services, Access Bundle, Proxy token, and a Session). This setup shows the container layout buyers care about.

## What this demonstrates

- Proxy runs in its own container (never shares the real credential with the agent).
- Agent container only receives a short-lived session token.
- Outbound requests go through the proxy via `HTTPS_PROXY`.
- Real API keys stay inside Infisical / the proxy.

## Files

- `docker-compose.yml` — Proxy + example agent side-by-side
- `agent/Dockerfile` — Minimal agent image that can call an HTTP API through the proxy

## Quick start (after you have a proxy token)

1. In Infisical → Agent Vault → create a Proxy and copy the **Proxy Token**.
2. Create an Access Bundle and a Session (or use the CLI to mint one).
3. Export the values:
   ```bash
   export INFISICAL_AGENT_VAULT_PROXY_TOKEN=...your-proxy-token...
   export INFISICAL_AGENT_VAULT_SESSION_TOKEN=...session-token...
   export INFISICAL_DOMAIN=http://localhost:8080   # or https://app.infisical.com
   ```
4. Start:
   ```bash
   docker compose up --build
   ```

The agent container will have `HTTPS_PROXY` pointed at the proxy and only the session token. Any HTTP client that respects the proxy env vars will have credentials injected on the way out.

## Official references

- https://infisical.com/docs/documentation/platform/agent-vault/guides/docker
- https://infisical.com/docs/documentation/platform/agent-vault/proxies
- https://infisical.com/docs/documentation/platform/agent-vault/guides/custom-agent
