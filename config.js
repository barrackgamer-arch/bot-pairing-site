// AMOLLODEV AGENT - Bot Pairing Configuration
// This file is SAFE to commit to GitHub (no secrets here)
// Real secrets (PAIRING_AUTH_TOKEN) go in Vercel Environment Variables

window.PAIRING_CONFIG = {
  // Pairing mode: 'free' = anyone can pair, 'authenticated' = requires verification
  mode: 'free',  // Change to 'authenticated' to require token

  // API base URL - update this to your deployed bot panel URL
  // For local dev: 'http://localhost:3000/api'
  // For production: 'https://your-bot-panel.vercel.app/api'
  apiBase: 'http://localhost:3000/api',

  // Demo mode - set to false when connecting to real bot
  demoMode: true,

  // Max retries for failed API calls
  maxRetries: 3,

  // Pairing code expiry (seconds)
  codeExpiry: 300,
};
