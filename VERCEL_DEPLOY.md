# Solana Token Scanner - Vercel Deployment

A demo version of the Solana Token Scanner showcasing AI-powered gem detection, neural network predictions, and technical indicators.

## 🚀 Deploy to Vercel

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Option 2: Manual Deploy

1. **Install Vercel CLI** (if not already installed):
```bash
npm i -g vercel
```

2. **Navigate to the project folder**:
```bash
cd solana-scanner-demo-vercel
```

3. **Install dependencies**:
```bash
npm install
```

4. **Deploy to Vercel**:
```bash
vercel
```

5. **Follow the prompts** and your site will be deployed!

## 📁 Project Structure

```
solana-scanner-demo-vercel/
├── app/
│   ├── components/       # React components
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main page with all features
├── next.config.mjs      # Next.js config (static export)
├── package.json         # Dependencies
├── tailwind.config.ts   # Tailwind CSS config
└── tsconfig.json        # TypeScript config
```

## ✨ Features Demo

- **Dashboard**: System stats, recent gems, AI features overview
- **Gem Finder**: Browse and filter high-potential tokens
- **Token Scanner**: Scan any token address for analysis
- **AI Predictions**: Neural network predictions with confidence scores
- **Technical Analysis**: RSI, MACD, Bollinger Bands, VWAP indicators

## 🛠 Built With

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (icons)

## 📝 Notes

This is a **demo version** with mock data for demonstration purposes. The full version includes:
- Real-time Solana blockchain monitoring
- Live price feeds from DexScreener
- ML model training on historical data
- Telegram bot integration
- WebSocket price alerts

## 🔗 Links

- Full Project: [solana-token-scanner/backend](../solana-token-scanner)
- Backend: Node.js + Express + SQLite

---

Built with ❤️ for the Solana ecosystem
