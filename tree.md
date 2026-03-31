upi-tourist/
│
├── apps/                          # 🚀 Deployable applications
│   │
│   ├── tourist-app/              # 📱 React Native / Next.js PWA
│   │   ├── src/
│   │   │   ├── screens/          # onboarding, home, pay, history
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── i18n/             # en.json, fr.json, zh.json, ja.json
│   │   │   └── api/              # typed API client (shared/types)
│   │   ├── package.json
│   │   └── Dockerfile
│   │
│   ├── merchant-portal/          # 🧾 Lightweight React web app
│   │   ├── src/
│   │   │   ├── pages/            # dashboard, qr-display, txn-history
│   │   │   └── components/
│   │   ├── package.json
│   │   └── Dockerfile
│   │
│   └── api-gateway/              # 🌐 Node.js + Express Gateway
│       ├── src/
│       │   ├── index.ts          # entry point
│       │   ├── middleware/       # jwt-auth, rate-limit, cors
│       │   ├── routes/           # proxy routes
│       │   └── proxy.ts          # http-proxy-middleware
│       ├── package.json
│       └── Dockerfile
│
├── services/                     # 🧠 Independent backend services
│   │
│   ├── kyc-service/              # 🔐 KYC & Identity verification (port 3001)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes/           # POST /kyc/init, /kyc/selfie
│   │   │   ├── mrz-parser.ts
│   │   │   ├── face-match.ts
│   │   │   └── kyc-state.ts      # state machine logic
│   │   ├── package.json
│   │   └── Dockerfile
│   │
│   ├── wallet-service/           # 💰 Wallet & ledger (port 3002)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes/           # /wallet, /debit, /credit
│   │   │   ├── wallet.service.ts
│   │   │   └── ledger.ts         # append-only transaction log
│   │   ├── package.json
│   │   └── Dockerfile
│   │
│   ├── payment-service/          # 💳 Payments (port 3003)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes/           # /payment/initiate, /confirm
│   │   │   ├── qr-parser.ts      # parses upi:// QR
│   │   │   ├── payment.service.ts
│   │   │   └── websocket.ts      # real-time confirmation
│   │   ├── package.json
│   │   └── Dockerfile
│   │
│   └── notification-service/     # 🔔 Notifications (port 3004)
│       ├── src/
│       │   ├── index.ts
│       │   ├── push.ts           # FCM push notifications
│       │   └── consumer.ts       # Redis pub/sub
│       ├── package.json
│       └── Dockerfile
│
├── workers/                      # ⚙️ Background jobs (no HTTP server)
│   │
│   ├── stripe-webhook-worker/
│   │   └── src/
│   │       ├── index.ts
│   │       └── stripe-handler.ts
│   │
│   └── expiry-checker/           # ⏰ Daily cron job
│       └── src/
│           └── index.ts          # freezes expired wallets
│
├── packages/                     # 📦 Shared libraries
│   │
│   ├── types/                    # Shared TypeScript interfaces
│   │   └── src/
│   │       ├── user.ts           # User, KYCStatus, VisaType
│   │       ├── wallet.ts         # Wallet, Transaction
│   │       └── payment.ts        # PaymentRequest, UPIQRData
│   │
│   ├── db/                       # Database client + migrations
│   │   └── src/
│   │       ├── client.ts         # Postgres pool
│   │       └── migrations/       # SQL migrations
│   │
│   └── redis/                    # Redis client + events
│       └── src/
│           ├── client.ts
│           └── events.ts
│
├── infra/                        # 🛠️ Infrastructure & deployment
│   ├── docker-compose.yml        # Full local setup
│   ├── docker-compose.dev.yml    # Dev overrides
│   └── nginx/
│       └── nginx.conf            # routing config
│
├── .github/
│   └── workflows/
│       └── ci.yml                # CI pipeline (lint + test)
│
├── package.json                  # Workspace root
├── turbo.json                    # Turborepo config
├── .env.example                  # Environment variables template
└── README.md                     # Documentation