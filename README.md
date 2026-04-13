# OptiSMB — AI Financial Co-Pilot for Small Business

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green)

**Upload a bank statement. Get instant AI-powered financial intelligence.**

[Live Demo](#demo) · [Deploy on Vercel](#deploy-on-vercel) · [Report Bug](https://github.com/SaiSugeet/OptiSMB/issues)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SaiSugeet/OptiSMB&env=OPENROUTER_API_KEY,OPENROUTER_MODEL&envDescription=OpenRouter%20API%20key%20and%20model%20ID&envLink=https://openrouter.ai)

</div>

---

## Overview

**OptiSMB** is a full-stack AI web application that transforms raw bank statements into actionable financial intelligence — built specifically for small and medium businesses.

Upload a PDF or try one of the three built-in demo datasets. Within seconds the AI extracts every transaction, categorizes spending, detects anomalies, calculates a financial health score, and generates tailored recommendations. A built-in chat assistant lets you ask natural-language questions about your data.

---

## Features

| Feature | Description |
|---|---|
| 📄 **PDF Upload** | Parse real bank statement PDFs — AI extracts and structures all transactions |
| 🎯 **Demo Mode** | 3 synthetic datasets (Retail / Freelancer / Restaurant) — no PDF needed |
| 🏷️ **Auto Categorization** | Transactions categorized into Rent, Inventory, Utilities, Food, Personal, Misc |
| 📊 **Visual Dashboard** | Pie chart (category split) + bar chart (monthly cash flow) via Recharts |
| 🏆 **Health Score** | 0–100 financial health score based on spending concentration and diversity |
| 🔍 **Anomaly Detection** | Flags transactions > 2× average and exact duplicate payments |
| 💡 **AI Insights** | 3–5 bullet insights, savings suggestions, and risk alerts grounded in your data |
| 💬 **Chat Assistant** | Natural-language chat powered by DeepSeek — answers questions about your finances |

---

## Demo

> No sign-up required. Uses built-in synthetic Indian business transaction data.

1. Open the app
2. Click **"Sample 1 — Retail Business (Mumbai)"**
3. Wait ~20 seconds for AI analysis
4. Explore the dashboard — charts, health score, anomaly alerts, insights
5. Ask the chat: *"How can I reduce my food spending?"*

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| PDF Parsing | pdf-parse v2 |
| AI | OpenRouter API → DeepSeek |
| State | React hooks (no Redux) |
| Storage | In-memory + sessionStorage (no database) |

---

## Architecture

```
                        ┌──────────────────────────┐
                        │        USER (WEB)        │
                        │ Upload PDF / Chat Input  │
                        └───────────┬──────────────┘
                                    │
                                    ▼
                    ┌──────────────────────────────┐
                    │       NEXT.JS FRONTEND       │
                    │ - Upload UI                 │
                    │ - Dashboard UI             │
                    │ - Chat Interface           │
                    └───────────┬──────────────────┘
                                │ API Calls
                                ▼
        ┌────────────────────────────────────────────────────┐
        │            NEXT.JS BACKEND (API ROUTES)           │
        │--------------------------------------------------│
        │ /api/parse     → PDF Extraction                  │
        │ /api/analyze   → Data Analysis                   │
        │ /api/chat      → AI Chat                         │
        └───────────┬──────────────────────────────────────┘
                    │
                    ▼
        ┌──────────────────────────────┐
        │      PDF PROCESSING LAYER    │
        │ - pdf-parse                 │
        │ - Raw text extraction       │
        └───────────┬──────────────────┘
                    │
                    ▼
        ┌──────────────────────────────┐
        │     AI PROCESSING LAYER      │
        │ (OpenRouter API)             │
        │------------------------------│
        │ - Transaction Structuring    │
        │ - Categorization             │
        │ - Insight Generation         │
        │ - Chat Responses             │
        └───────────┬──────────────────┘
                    │
                    ▼
        ┌──────────────────────────────┐
        │   ANALYTICS ENGINE (LOCAL)   │
        │------------------------------│
        │ - Total Spending             │
        │ - Category Breakdown         │
        │ - Financial Score            │
        │ - Trend Analysis             │
        │ - Anomaly Detection          │
        └───────────┬──────────────────┘
                    │
                    ▼
        ┌──────────────────────────────┐
        │        DATA OUTPUT           │
        │ - Structured JSON            │
        │ - Insights                   │
        │ - Metrics                    │
        └───────────┬──────────────────┘
                    │
                    ▼
        ┌──────────────────────────────┐
        │        DASHBOARD UI          │
        │------------------------------│
        │ - Charts (Recharts)          │
        │ - Insights Panel             │
        │ - Alerts                     │
        │ - Financial Score            │
        └──────────────────────────────┘
```

---

## Project Structure

```
├── app/
│   ├── page.tsx                  # Home — upload & demo selector
│   ├── dashboard/page.tsx        # Dashboard page
│   └── api/
│       ├── parse/route.ts        # PDF text extraction endpoint
│       ├── analyze/route.ts      # AI analysis pipeline endpoint
│       └── chat/route.ts         # AI chat endpoint
├── components/
│   ├── Upload.tsx                # PDF upload + demo buttons
│   ├── Dashboard.tsx             # Full dashboard layout
│   ├── Charts.tsx                # Recharts pie + bar charts
│   ├── Insights.tsx              # AI insights, tips, alerts
│   └── Chat.tsx                  # Chat UI + message history
├── lib/
│   ├── openrouter.ts             # All OpenRouter AI calls
│   ├── parser.ts                 # PDF text extraction
│   └── analyzer.ts               # Local analytics engine
├── sample-data/
│   ├── demo1.json                # Retail Business — Mumbai
│   ├── demo2.json                # Freelancer — Bengaluru
│   └── demo3.json                # Restaurant Owner — Delhi
└── .env.local                    # API keys (not committed)
```

---

## API Reference

| Endpoint | Method | Body | Response |
|---|---|---|---|
| `/api/parse` | `POST` | `FormData { file: PDF }` | `{ rawText: string }` |
| `/api/analyze` | `POST` | `{ rawText }` or `{ useDemoData, demoIndex }` | Full analysis payload |
| `/api/chat` | `POST` | `{ query: string, context: object }` | `{ reply: string }` |

---

## Local Development

### Prerequisites
- Node.js 18+
- An [OpenRouter](https://openrouter.ai) API key (free tier available)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/SaiSugeet/OptiSMB.git
cd OptiSMB

# 2. Install dependencies
npm install

# 3. Add environment variables
cp .env.example .env.local
# Edit .env.local and add your OPENROUTER_API_KEY

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploy on Vercel

The fastest way to deploy is via the button below — it clones the repo to your Vercel account and prompts you for the two required environment variables.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SaiSugeet/OptiSMB&env=OPENROUTER_API_KEY,OPENROUTER_MODEL&envDescription=OpenRouter%20API%20key%20and%20model%20ID&envLink=https://openrouter.ai)

### Manual deployment

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add the following environment variables in Vercel project settings:

| Variable | Value |
|---|---|
| `OPENROUTER_API_KEY` | Your key from openrouter.ai |
| `OPENROUTER_MODEL` | `deepseek/deepseek-chat` |

4. Deploy — the demo mode works out of the box for all visitors, no API key needed on their end.

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
OPENROUTER_API_KEY=your_openrouter_key_here
OPENROUTER_MODEL=deepseek/deepseek-chat
```

---

## License

MIT © [SaiSugeet](https://github.com/SaiSugeet)
