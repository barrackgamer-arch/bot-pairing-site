# AMOLLODEV AGENT - Bot Pairing Site

A public-facing web interface for managing AMOLLODEV AGENT bot pairings.

## 🚀 Quick Start

1. **Clone the repo**
2. **Edit config.js** to set:
   - `mode`: 'free' (anyone can pair) or 'authenticated' (requires token)
   - `apiBase`: your bot panel API URL
   - `demoMode`: false (when connecting to real bot)
3. **Deploy to Vercel**:
   - Connect your GitHub repo to Vercel
   - Vercel auto-deploys on every push

## 📦 Files

- `index.html` - Main pairing dashboard
- `style.css` - Styling (responsive)
- `config.js` - Configuration (safe to commit)
- `.gitignore` - Excludes sensitive files
- `README.md` - This file

## 🔒 Security

- **Never commit** `.env` files or real bot tokens
- Set `PAIRING_AUTH_TOKEN` in Vercel Environment Variables (not in code)
- The bot's source code is NOT in this repo (only the pairing website)

## 🎛️ Pairing Modes

| Mode | Description |
|------|-------------|
| `free` | Anyone can generate pairing codes |
| `authenticated` | Requires `PAIRING_AUTH_TOKEN` to generate codes |

## 📡 API Endpoints (provided by bot panel)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/status` | GET | Returns active pairings count |
| `/my-pairs` | GET | Returns list of active pairings |
| `/gen-pair` | POST | Generates new pairing code |
| `/unpair` | POST | Removes a pairing by index |
| `/pairmode` | POST | Toggles pairing mode (owner only) |

## 🛠️ Vercel Deployment

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your GitHub repo
4. Set Environment Variables (if needed):
   - `PAIRING_AUTH_TOKEN` - Shared secret for authenticated mode
5. Deploy!

## 📝 License

MIT
