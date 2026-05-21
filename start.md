# MASTER PROJECT SPECIFICATION

## AI-Powered Paper Trading Platform (Next.js Full Stack)

---

# 1. SYSTEM ARCHITECTURE & TECH STACK

---

# Project Goal

Build a full-stack AI-powered paper trading platform that:

* fetches live stock market data
* analyzes technical indicators
* processes market/news sentiment
* executes automated paper trades
* manages virtual wallets/holdings
* provides AI-powered stock analysis
* simulates real trading without real money
* behaves like a simplified version of:

  * Groww
  * Zerodha
  * TradingView

---

# SYSTEM DESIGN PRINCIPLE

Architecture Style:

```txt
Event-Driven + Modular Monolith
```

Why:

* easier to scale later
* easier debugging
* clean separation of concerns
* queue-friendly
* ideal for realtime systems

---

# FRONTEND STACK

| Technology                   | Purpose              | Reason                       |
| ---------------------------- | -------------------- | ---------------------------- |
| Next.js 15                   | Full-stack framework | SSR, API routes, scalability |
| TypeScript                   | Type safety          | Safer financial logic        |
| Tailwind CSS                 | Styling              | Fast UI development          |
| Shadcn UI                    | Components           | Modern dashboard UI          |
| Zustand                      | State management     | Lightweight realtime state   |
| React Query / TanStack Query | Server state         | Caching + realtime sync      |
| TradingView Widgets          | Charts               | Professional charting        |
| Socket.IO Client             | Realtime updates     | Live portfolio/prices        |

---

# BACKEND STACK

| Technology             | Purpose         | Reason                       |
| ---------------------- | --------------- | ---------------------------- |
| Next.js Route Handlers | APIs            | Full-stack simplicity        |
| Node.js                | Runtime         | Async event processing       |
| BullMQ                 | Queue system    | Background jobs              |
| Redis                  | Queue + caching | Fast realtime infrastructure |
| WebSocket Server       | Live updates    | Instant UI sync              |

---

# DATABASE STACK

| Technology                                              | Purpose              | Reason                          |
| ------------------------------------------------------- | -------------------- | ------------------------------- |
| PostgreSQL                                              | Primary database     | Reliable financial transactions |
| [Supabase](https://supabase.com?utm_source=chatgpt.com) | Hosted Postgres/Auth | Free + realtime                 |
| Prisma ORM                                              | Database ORM         | Type-safe queries               |

---

# AI STACK

| Technology                                                         | Purpose                   |
| ------------------------------------------------------------------ | ------------------------- |
| [Google Gemini API](https://ai.google.dev/?utm_source=chatgpt.com) | AI assistant              |
| Structured Prompting                                               | Explainable analysis      |
| Tool Calling Layer                                                 | Controlled data retrieval |

---

# MARKET DATA APIS

| API                                                                                  | Purpose           |
| ------------------------------------------------------------------------------------ | ----------------- |
| [Upstox API](https://upstox.com/developer/api-documentation/?utm_source=chatgpt.com) | Live NSE/BSE data |
| WebSocket Feed                                                                       | Realtime prices   |
| Historical Candle APIs                                                               | Backtesting       |

---

# NEWS & SENTIMENT APIs

| API                                                   | Purpose             |
| ----------------------------------------------------- | ------------------- |
| [NewsAPI](https://newsapi.org?utm_source=chatgpt.com) | News headlines      |
| RSS Feeds                                             | Market news         |
| Economic Times RSS                                    | Indian finance news |

---

# AUTHENTICATION

| Tool               | Reason            |
| ------------------ | ----------------- |
| Supabase Auth      | Free + secure     |
| JWT Sessions       | Stateless auth    |
| Row Level Security | Wallet protection |

---

# DEPLOYMENT

| Service                                               | Purpose              |
| ----------------------------------------------------- | -------------------- |
| [Vercel](https://vercel.com?utm_source=chatgpt.com)   | Frontend hosting     |
| [Railway](https://railway.app?utm_source=chatgpt.com) | Worker hosting       |
| Redis Cloud                                           | Queue infrastructure |

---

# CORE SYSTEM MODULES

---

## 1. Market Data Engine

Responsibilities:

* live stock feed
* candle generation
* websocket processing
* indicator calculations

---

## 2. Strategy Engine

Responsibilities:

* RSI checks
* MACD checks
* signal generation
* rule execution

---

## 3. Paper Trading Engine

Responsibilities:

* virtual order execution
* wallet updates
* holdings management
* P&L calculation

---

## 4. AI Analysis Engine

Responsibilities:

* answer stock questions
* explain trades
* analyze charts/news
* provide confidence score

---

## 5. Queue System

Responsibilities:

* asynchronous execution
* retries
* scheduling
* background processing

---

## 6. Notification Engine

Responsibilities:

* trade alerts
* AI alerts
* market notifications

---

# HIGH LEVEL DATA FLOW

```txt
Market Feed
    ↓
Market Queue
    ↓
Strategy Engine
    ↓
Signal Queue
    ↓
Trade Engine
    ↓
Wallet Update
    ↓
Realtime Frontend
```

---

# 2. COMPLETE DIRECTORY STRUCTURE

```txt
project-root/
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   ├── (auth)/
│   │   ├── dashboard/
│   │   ├── wallet/
│   │   ├── portfolio/
│   │   ├── ai-assistant/
│   │   ├── strategies/
│   │   ├── market/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── stocks/
│   │   │   ├── trades/
│   │   │   ├── wallet/
│   │   │   ├── ai/
│   │   │   └── strategies/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── charts/
│   │   ├── dashboard/
│   │   ├── wallet/
│   │   ├── portfolio/
│   │   ├── ai/
│   │   └── layout/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── wallet/
│   │   ├── trading/
│   │   ├── ai/
│   │   ├── strategies/
│   │   ├── market/
│   │   └── notifications/
│   │
│   ├── engine/
│   │   ├── indicators/
│   │   │   ├── rsi.ts
│   │   │   ├── macd.ts
│   │   │   ├── sma.ts
│   │   │   └── bollinger.ts
│   │   │
│   │   ├── strategy/
│   │   │   ├── strategy-runner.ts
│   │   │   ├── signal-generator.ts
│   │   │   └── rules/
│   │   │
│   │   ├── execution/
│   │   │   ├── paper-trade.ts
│   │   │   ├── wallet-manager.ts
│   │   │   └── holdings-manager.ts
│   │   │
│   │   ├── ai/
│   │   │   ├── gemini.ts
│   │   │   ├── prompts/
│   │   │   └── tools/
│   │   │
│   │   └── backtesting/
│   │       ├── replay-engine.ts
│   │       └── metrics.ts
│   │
│   ├── queues/
│   │   ├── strategy.queue.ts
│   │   ├── trade.queue.ts
│   │   ├── ai.queue.ts
│   │   └── news.queue.ts
│   │
│   ├── workers/
│   │   ├── strategy.worker.ts
│   │   ├── trade.worker.ts
│   │   ├── ai.worker.ts
│   │   └── news.worker.ts
│   │
│   ├── services/
│   │   ├── upstox/
│   │   ├── news/
│   │   ├── websocket/
│   │   └── redis/
│   │
│   ├── store/
│   │   ├── auth.store.ts
│   │   ├── market.store.ts
│   │   ├── wallet.store.ts
│   │   └── ai.store.ts
│   │
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── redis.ts
│   │   ├── auth.ts
│   │   └── utils.ts
│   │
│   ├── types/
│   │   ├── market.types.ts
│   │   ├── trade.types.ts
│   │   ├── ai.types.ts
│   │   └── wallet.types.ts
│   │
│   └── middleware.ts
│
├── .env
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── README.md
```

---

# 3. FEATURE ROADMAP (PHASED APPROACH)

---

# PHASE 1 — CORE INFRASTRUCTURE + PAPER TRADING MVP

Goal:
Build working trading simulation infrastructure.

---

## Features

### Authentication

* signup/login
* JWT sessions
* protected routes

### Wallet System

* virtual balance
* deposit/withdraw
* transaction history

### Market Feed

* live stock prices
* watchlist
* realtime updates

### Paper Trading

* buy/sell
* holdings
* order history

### Basic Dashboard

* portfolio value
* profit/loss
* open positions

### Queue Infrastructure

* Redis
* BullMQ
* worker processing

---

# PHASE 2 — STRATEGY ENGINE + AUTOMATION

Goal:
Enable automated trading.

---

## Features

### Indicator Engine

* RSI
* MACD
* SMA
* VWAP

### Rule-Based Strategy Engine

* predefined strategies
* signal generation
* scheduled scanning

### Auto Paper Trading

* auto buy/sell
* strategy execution logs

### Realtime Notifications

* signal alerts
* trade alerts

### Market Scanner

* top gainers
* unusual volume

---

# PHASE 3 — AI JARVIS ASSISTANT

Goal:
Add AI-powered analysis layer.

---

## Features

### AI Chat Assistant

Example:

```txt
Can I buy Infosys at 1500?
```

### AI Analysis

* technical analysis
* sentiment analysis
* confidence scoring

### AI Trade Explanation

* why trade triggered
* risk reasoning

### AI Market Summary

* daily overview
* sector analysis

---

# PHASE 4 — BACKTESTING + ADVANCED ANALYTICS

Goal:
Optimize strategies professionally.

---

## Features

### Backtesting Engine

* historical replay
* strategy comparison

### Advanced Metrics

* Sharpe ratio
* drawdown
* win rate

### Strategy Marketplace (Optional)

* save strategies
* share strategies

### AI Strategy Generator

* generate rules using AI

---

# 4. STEP-BY-STEP TASK CHECKLIST (PHASE 1)

---

# STEP 1 — Project Initialization

### Tasks

* Create Next.js app
* Configure TypeScript
* Setup Tailwind
* Setup Shadcn UI
* Configure ESLint/Prettier
* Create environment variables
* Setup absolute imports

---

# STEP 2 — Database Setup

### Tasks

* Setup Supabase project
* Install Prisma
* Configure PostgreSQL connection
* Create Prisma schema
* Run first migration
* Create Prisma client singleton

---

# STEP 3 — Authentication

### Tasks

* Configure Supabase Auth
* Create signup API
* Create login API
* Create auth middleware
* Create protected dashboard route
* Persist session

---

# STEP 4 — Wallet System

### Tasks

* Create wallet schema
* Create transaction schema
* Create wallet APIs
* Build deposit logic
* Build withdrawal logic
* Add transaction history

---

# STEP 5 — Market Feed Infrastructure

### Tasks

* Create Upstox API service
* Fetch stock list
* Fetch stock prices
* Create websocket connection
* Stream realtime prices
* Store latest market state

---

# STEP 6 — Portfolio System

### Tasks

* Create holdings schema
* Create orders schema
* Create positions schema
* Build buy order API
* Build sell order API
* Calculate average price
* Calculate P&L

---

# STEP 7 — Queue Infrastructure

### Tasks

* Setup Redis
* Setup BullMQ
* Create strategy queue
* Create trade queue
* Create workers
* Add retry logic

---

# STEP 8 — Paper Trading Engine

### Tasks

* Validate balance
* Simulate order execution
* Update holdings
* Update wallet
* Create trade logs
* Emit realtime updates

---

# STEP 9 — Dashboard UI

### Tasks

* Create sidebar layout
* Build wallet card
* Build holdings table
* Build portfolio summary
* Add realtime updates
* Add charts

---

# STEP 10 — Realtime Infrastructure

### Tasks

* Setup Socket.IO
* Emit market updates
* Emit trade updates
* Sync dashboard state
* Add reconnect handling

---

# 5. TECHNICAL BOTTLENECKS & RISKS

---

# 1. WALLET CONSISTENCY ISSUES

## Problem

Two simultaneous trades may:

* spend same balance
* create negative wallet
* duplicate holdings

---

## Solution

Use:

* database transactions
* sequential trade queue
* row locking

---

# 2. WEBSOCKET OVERLOAD

## Problem

Realtime stock feeds generate massive updates.

---

## Solution

* throttle updates
* batch updates
* cache latest state in Redis

---

# 3. AI HALLUCINATIONS

## Problem

Gemini may invent analysis.

---

## Solution

* never let AI access raw DB
* use structured tool outputs
* deterministic prompts
* confidence scoring

---

# 4. STRATEGY OVERFITTING

## Problem

Strategy works historically but fails live.

---

## Solution

* robust backtesting
* paper trading validation
* walk-forward testing

---

# 5. QUEUE FAILURE

## Problem

Jobs may:

* fail
* duplicate
* process twice

---

## Solution

* retries
* idempotent execution
* dead-letter queues

---

# 6. RATE LIMITS

## Problem

Market APIs may limit requests.

---

## Solution

* Redis caching
* websocket usage
* batching requests

---

# 7. STATE MANAGEMENT COMPLEXITY

## Problem

Realtime UI sync becomes inconsistent.

---

## Solution

Separate:

* server state → React Query
* client UI state → Zustand

---

# 8. SECURITY RISKS

## Risks

* exposed API keys
* fake wallet manipulation
* unauthorized trades

---

## Solutions

* server-only secrets
* RLS policies
* middleware auth
* API validation
* rate limiting

---

# 9. BACKTESTING PERFORMANCE

## Problem

Historical simulations become slow.

---

## Solution

* batch candle processing
* worker queues
* precomputed indicators

---

# 10. EVENT STORMS

## Problem

One price update may trigger:

* strategies
* AI
* alerts
* UI updates

---

## Solution

Use:

* event filtering
* cooldown systems
* debouncing

---

# FINAL ENGINEERING PRINCIPLES

---

# PRIORITY ORDER

Always prioritize:

```txt
Correctness
→ Reliability
→ Consistency
→ Observability
→ Performance
→ AI sophistication
```

NOT the reverse.

---

# INITIAL MVP RULE

The first successful version should ONLY guarantee:

```txt
Realtime prices
+
Stable wallet
+
Correct paper trades
+
Basic automation
```

Everything else is secondary.

---

# LONG-TERM SYSTEM VISION

Final architecture should evolve into:

```txt
AI Trading Copilot
+
Paper Trading Platform
+
Quant Research Engine
+
Realtime Market Intelligence System
```
