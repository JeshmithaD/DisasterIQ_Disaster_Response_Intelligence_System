# 🛡️ DisasterIQ — Distributed Disaster Response Intelligence System

<p align="center">
  <img src="frontend/public/images/emergency-ops.png" width="800" alt="Emergency Operations Center" />
</p>

> **Architected a fault-tolerant, big data streaming pipeline with Apache Kafka and integrated ML prediction models with geospatial mapping for emergency resource allocation. Built a USSD interface for low-connectivity rural access; presented to industry judges at inter-college level.**

[![CI/CD](https://github.com/yourusername/disasteriq/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/disasteriq/actions)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/typescript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         NGINX REVERSE PROXY                        │
│                    (Rate Limiting, SSL, Caching)                   │
└────────────┬──────────────────────────┬─────────────────────────────┘
             │                          │
   ┌─────────▼──────────┐    ┌─────────▼──────────┐
   │   React Frontend    │    │   FastAPI Backend   │
   │   (Vite + TS)       │    │   (Async Python)    │
   │                     │    │                     │
   │ • Dashboard         │◄──►│ • REST API (v1)     │
   │ • Disaster Map      │    │ • WebSocket Gateway  │
   │ • Analytics         │    │ • JWT Auth + RBAC    │
   │ • AI Insights       │    │ • Alembic Migrations │
   └─────────────────────┘    └─────────┬───────────┘
                                        │
                ┌───────────────────────┼───────────────────────┐
                │                       │                       │
      ┌─────────▼────────┐   ┌─────────▼────────┐   ┌─────────▼────────┐
      │   PostgreSQL 16   │   │     Redis 7       │   │   Apache Kafka   │
      │   (Primary DB)    │   │   (Cache + Pub)   │   │   (Streaming)    │
      └──────────────────┘   └──────────────────┘   └─────────┬────────┘
                                                              │
                                                    ┌─────────▼────────┐   ┌──────────────────┐
                                                    │  AI/ML Service   │   │  Web3 / Blockchain │
                                                    │  • Risk Scoring  │   │ • Immutable Ledger │
                                                    │  • Forecasting   │   │ • Fund Trailing    │
                                                    │  • Feature Eng.  │   └──────────────────┘
                                                    └──────────────────┘
      ┌──────────────────┐   ┌──────────────────┐
      │   Prometheus      │   │     Grafana       │
      │   (Metrics)       │   │   (Dashboards)    │
      └──────────────────┘   └──────────────────┘
```

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 📱 **USSD Offline Interface** | 2G/Rural accessibility reporting emergency endpoints integrated directly into big data event streams |
| 🗺️ **Interactive Disaster Map** | Real-time Leaflet map with severity-coded markers and zone tracking |
| 📊 **Analytics Dashboard** | Recharts-powered visualizations: trends, response efficiency, resource distribution |
| 🤖 **AI Risk Predictions** | ML-powered risk scoring, severity classification, and resource demand forecasting |
| 💎 **Blockchain Transparency** | Web3 Smart Contracts and Cryptographic Ledgers ensuring immutable verification of allocated relief resources |
| ⚡ **Real-time Streaming** | Kafka pipeline for disaster events, alerts, and resource updates with DLQ |
| 🔐 **JWT Authentication** | Secure auth with bcrypt hashing, access/refresh tokens, and RBAC |
| 💾 **Redis Caching** | Cache-aside pattern with TTL-based expiry and pattern invalidation |
| 📱 **WebSocket Alerts** | Real-time alert broadcasting to connected clients |
| 🐳 **Docker Compose** | Full infrastructure stack: PostgreSQL, Redis, Kafka, Prometheus, Grafana |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 + TypeScript | UI framework |
| Vite 6 | Build tool |
| Tailwind CSS 4 | Styling (red/white emergency theme) |
| Framer Motion | Animations & micro-interactions |
| React Query | Data fetching & caching |
| Zustand | State management |
| Leaflet.js | Map visualization |
| Recharts | Data charts |

### Backend & Scalability
| Technology | Purpose |
|-----------|---------|
| FastAPI | Async API framework |
| SQLAlchemy 2 (async) | ORM |
| Alembic | Database migrations |
| Apache Kafka | Big Data event streaming pipeline |
| Redis | Caching layer |
| Python Hash Libraries | Cryptographic Proof-of-Work Blockchain Ledger |
| Solidity / Web3 | DisasterReliefFund Smart Contracts |

### Infrastructure
| Technology | Purpose |
|-----------|---------|
| Docker Compose | Service orchestration |
| Nginx | Reverse proxy |
| PostgreSQL 16 | Primary database |
| Prometheus + Grafana | Monitoring |
| GitHub Actions | CI/CD |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- Docker & Docker Compose

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/disasteriq.git
cd disasteriq

# Frontend
cd frontend && npm install && cd ..

# Backend
cd backend && pip install -r requirements.txt && cd ..
```

### 2. Start Infrastructure
```bash
docker-compose up -d  # PostgreSQL, Redis, Kafka, Prometheus, Grafana
```

### 3. Run Development Servers
```bash
# Terminal 1 — Frontend
cd frontend && npm run dev

# Terminal 2 — Backend
cd backend && uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 4. Access
| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| API Docs | http://localhost:8000/docs |
| Grafana | http://localhost:3001 |
| Prometheus | http://localhost:9090 |

---

## 📂 Project Structure

```
disasteriq/
├── frontend/               # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/     # Layout, shared UI components
│   │   ├── pages/          # Route-based pages
│   │   ├── lib/            # Utilities, constants
│   │   ├── api/            # API client (Axios)
│   │   ├── store/          # Zustand stores
│   │   └── types/          # TypeScript interfaces
│   └── public/images/      # Disaster imagery
├── backend/                # FastAPI async API
│   ├── routers/            # API route handlers
│   ├── models/             # SQLAlchemy models
│   ├── schemas/            # Pydantic schemas
│   ├── services/           # Business logic (auth, cache, kafka)
│   ├── config/             # Settings, database
│   └── alembic/            # Database migrations
├── ml-service/             # AI/ML prediction engine
├── infra/                  # DevOps configs
│   ├── nginx/              # Reverse proxy
│   └── prometheus/         # Monitoring
├── .github/workflows/      # CI/CD pipelines
└── docker-compose.yml      # Infrastructure stack
```

---

## 📸 Screenshots

| Dashboard | Login |
|-----------|-------|
| ![Dashboard](frontend/public/images/emergency-ops.png) | ![Login](frontend/public/images/rescue-operation.png) |

| Map View | Disasters |
|----------|-----------|
| ![Map](frontend/public/images/hurricane-disaster.png) | ![Disasters](frontend/public/images/earthquake-disaster.png) |

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Built with ❤️ for disaster response coordination
</p>
