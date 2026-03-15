# Adil Amnas Portfolio (Frontend + Backend + MongoDB)

This repository is now split into two independent subprojects:

- `frontend/`: React + Vite + Tailwind UI
- `backend/`: Express + MongoDB API for contact messages

## Prerequisites

- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Setup

1. Install dependencies for both apps:

```bash
npm run install:all
```

2. Create backend env file:

```bash
cp backend/.env.example backend/.env
```

3. Update `backend/.env` with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/adil_amnas_portfolio
```

4. (Optional) Create frontend env file for deployed setups:

```bash
cp frontend/.env.example frontend/.env
```

When `VITE_API_URL` is empty in local dev, Vite proxy sends `/api/*` requests to `http://localhost:5000`.

## Run

Start backend:

```bash
npm run dev:backend
```

Start frontend in a second terminal:

```bash
npm run dev:frontend
```

## API Endpoints

- `GET /api/health`
- `POST /api/contact`
- `GET /api/messages`
