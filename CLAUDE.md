# LexiBot — AI Legal Chatbot

Full-stack legal chatbot using React + Node.js + MongoDB + Hugging Face AI.

## Project Structure

```
lexibot/
├── frontend/          # React + Vite + TypeScript + Tailwind
└── backend/           # Node.js + Express + MongoDB
```

## Running the Project

### Run everything (recommended)
```bash
npm run dev
```
This starts both backend (port 5000) and frontend (port 5173) concurrently.

### Run separately
```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

### Install dependencies (first time)
```bash
npm run install:all
```

## Frontend (React/Vite)
- Directory: `frontend/`
- Dev server: `cd frontend && npm run dev`
- Runs on: http://localhost:5173
- Proxy: `/api` → `http://localhost:5000`

## Backend (Express/Node)
- Directory: `backend/`
- Dev server: `cd backend && npm run dev` (uses nodemon)
- Runs on: http://localhost:5000
- Requires MongoDB running locally (`mongodb://localhost:27017/lexibot`)

## Environment Variables

### backend/.env (required)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lexibot
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
HUGGINGFACE_API_KEY=<your_key>
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Key Files
- `backend/config/openai.js` — Hugging Face AI client + streaming logic
- `backend/routes/chat.js` — Chat API endpoints (SSE streaming)
- `backend/routes/auth.js` — Auth endpoints
- `frontend/src/hooks/useChat.ts` — Chat state + streaming logic
- `frontend/src/components/ChatWindow.tsx` — Main chat UI
- `frontend/src/lib/api.ts` — Axios API client

## Tech Stack
- **AI**: Hugging Face Router API (`moonshotai/Kimi-K2-Instruct-0905`) via OpenAI SDK
- **Auth**: JWT + bcrypt
- **DB**: MongoDB + Mongoose
- **Streaming**: Server-Sent Events (SSE)
