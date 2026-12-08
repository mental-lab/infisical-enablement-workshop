// Minimal demo agent that would use the proxy
// In a real workshop you replace this with Claude Code, a custom harness, etc.

console.log('=== Agent Vault Demo Agent ===');
console.log('HTTPS_PROXY:', process.env.HTTPS_PROXY ? '(set — real credentials stay at the proxy)' : '(not set)');
console.log('Session token present:', !!process.env.INFISICAL_AGENT_VAULT_SESSION_TOKEN);
console.log('');
console.log('This container has no real API keys.');
console.log('Any outbound HTTPS request will go through the Agent Vault proxy,');
console.log('which attaches the real credential from Infisical.');
console.log('');
console.log('Sleeping so you can inspect the container...');
setInterval(() => {}, 1000);
