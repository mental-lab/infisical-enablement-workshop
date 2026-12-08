// Minimal Node.js app that reads secrets injected by Infisical CLI
console.log('=== Infisical Secrets Demo ===');
console.log('NODE_ENV:', process.env.NODE_ENV || '(not set)');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '*** set ***' : '(not set)');
console.log('API_KEY:', process.env.API_KEY ? '*** set ***' : '(not set)');

if (!process.env.DATABASE_URL) {
  console.error('\n❌ Secrets not injected. Run with: infisical run -- npm start');
  process.exit(1);
}

console.log('\n✅ Secrets successfully injected by Infisical!');
