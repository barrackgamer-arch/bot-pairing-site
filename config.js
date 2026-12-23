// AMOLLODEV AGENT - Bot Pairing Configuration
// This file is SAFE to commit to GitHub (no secrets here)
// Real secrets (PAIRING_AUTH_TOKEN) go in Vercel Environment Variables

window.PAIRING_CONFIG = {
  // Pairing mode: 'free' = anyone can pair, 'authenticated' = requires token
  mode: 'free',

  // API base URL - update this to your deployed bot panel URL
  // For local dev: 'http://localhost:3000/api'
  // For production: 'https://your-bot-panel.vercel.app/api'
  // Leave empty to use demo mode
  apiBase: '',

  // Demo mode - auto-enabled when apiBase is empty
  // Set to false and provide apiBase for real bot connection
  demoMode: true,

  // Max retries for failed API calls
  maxRetries: 3,

  // Pairing code expiry (seconds)
  codeExpiry: 120,

  // Bot name and branding
  botName: 'AMOLLODEV AGENT',
  botVersion: 'V2.19.0',

  // Stats refresh interval (ms)
  statsInterval: 15000,

  // Polling interval for connection status (ms)
  pollInterval: 3000,

  // Max polling duration (ms)
  maxPollDuration: 360000,

  // Connection timeout (ms)
  connectionTimeout: 10000,

  // Enable/disable features
  features: {
    stats: true,
    countrySelector: true,
    languagePicker: true,
    confetti: true,
    webBackground: true,
  },
};
