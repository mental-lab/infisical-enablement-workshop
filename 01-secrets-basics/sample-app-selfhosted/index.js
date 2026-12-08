// Minimal Node.js app that reads secrets injected by Infisical CLI
// Works against Infisical Cloud or a self-hosted instance
console.log('=== Infisical Secrets Demo (Self-hosted ready) ===');
console.log('NODE_ENV:', process.env.NODE_ENV || '(not set)');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '*** set ***' : '(not set)');
console.log('API_KEY:', process.env.API_KEY ? '*** set ***' : '(not set)');

if (!process.env.DATABASE_URL && !process.env.API_KEY) {
  console.error('\n❌ Secrets not injected.');
  console.error('   For self-hosted: infisical run --domain http://localhost:8080 --env=dev -- node index.js');
  console.error('   For Cloud:       infisical run --env=dev -- node index.js');
  process.exit(1);
}

console.log('\n✅ Secrets successfully injected by Infisical!');
