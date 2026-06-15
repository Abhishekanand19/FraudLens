# FraudLens | Enterprise Fraud Intelligence Platform

FraudLens is a production-grade enterprise fraud intelligence platform designed for banks. It enables security officers and risk auditors to trace suspicious account transactions, run graph network calculations (like cycle analysis and PageRank flow centralities), and triage alerts through a high-performance, dark-mode dashboard interface.

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Axios.
- **Backend**: Python FastAPI, NetworkX (Graph Analytics Layer).
- **Database**: PostgreSQL (SQLAlchemy & session management scaffolding configured).

---

## Directory Architecture

```
fraudlens_hackathon/
├── backend/                  # Python FastAPI Backend
│   ├── app/
│   │   ├── api/              # Endpoint modules (v1)
│   │   │   ├── endpoints/    # Auth, Alerts, Graph, Analytics endpoints
│   │   │   └── router.py     # Main API router orchestrator
│   │   ├── core/             # Configuration settings (CORS, URLs)
│   │   ├── db/               # PostgreSQL session manager & connection pool
│   │   ├── models/           # SQLAlchemy DB Models (User, Alert)
│   │   ├── schemas/          # Pydantic validation schemas
│   │   ├── services/         # Graph intelligence service (NetworkX wrapper)
│   │   └── main.py           # FastAPI server entry point
│   ├── requirements.txt      # Python dependencies
│   └── README.md
│
├── frontend/                 # Vite + React TypeScript Frontend
│   ├── src/
│   │   ├── components/       # Layouts, Topbar, Sidebar
│   │   ├── context/          # State management (Auth, Alerts contexts)
│   │   ├── pages/            # View pages (Dashboard, Alerts, GraphView, Settings)
│   │   ├── services/         # API HTTP Client (Axios configuration)
│   │   ├── styles/           # Tailwind variables & global styles
│   │   ├── App.tsx           # Router and providers mounting
│   │   └── main.tsx          # App entry point
│   ├── tailwind.config.js    # Design system, variables, custom themes
│   ├── postcss.config.js     # PostCSS setup
│   ├── index.html            # Core layout HTML & fonts loader
│   ├── package.json          # Node dependencies
│   └── README.md
```

---

## Getting Started

### 1. Backend Server Setup

Ensure you have Python 3.10+ installed.

1. Navigate to the backend directory and install packages:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. Start the FastAPI development server:
   ```bash
   python -m uvicorn app.main:app --reload --port 8000
   ```

3. View backend API docs:
   - Interactive Swagger docs: [http://localhost:8000/docs](http://localhost:8000/docs)
   - Alternative Redoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### 2. Frontend Setup

Ensure you have Node.js v20+ installed.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   npm install
   ```

2. Spin up the Vite dev server:
   ```bash
   npm run dev
   ```

3. Open your browser: [http://localhost:5173](http://localhost:5173)

---

## Architectural Highlights

1. **Design System & Theme**: Custom enterprise slate-blue palette (`#090D16` baseline) with custom HSL maps for glows, glowing alerts (Rose for critical, Amber for high), and smooth state translations via Framer Motion.
2. **NetworkX Graph Processing**: The backend imports `networkx` to run PageRank influence scoring and directed simple cycle detection (e.g. exfiltration transaction loops), feeding results straight to the interactive visual SVG canvas on the frontend.
3. **Pydantic Validation**: Strict schemas guarantee all ledger transactions and alerts adhere to bank auditing protocols before hit states change.
