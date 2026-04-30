# LexiBot — AI Legal Chatbot

## Project Structure
```
lexibot/          ← you are here (workspace root)
├── frontend/     # React + Vite + TypeScript (port 5173)
├── backend/      # Node.js + Express + MongoDB (port 5000)
└── package.json  # Root scripts
```

## CRITICAL: Never run `npm run dev` directly — it hangs forever.

## Running the Project

To start everything, run:
```
start-dev.bat
```

Or start each part separately (always in a new window):
```
start "Backend"  cmd /k "cd backend && npm run dev"
start "Frontend" cmd /k "cd frontend && npm run dev"
```

## Install Dependencies (first time)
```
npm run install:all
```

## Tech Stack
- AI: Hugging Face (`moonshotai/Kimi-K2-Instruct-0905`)
- Auth: JWT + bcrypt
- DB: MongoDB on localhost:27017
- Streaming: Server-Sent Events (SSE)

## Key Files
- `backend/config/openai.js` — AI client
- `backend/routes/chat.js` — Chat API
- `frontend/src/hooks/useChat.ts` — Chat logic
- `frontend/src/components/ChatWindow.tsx` — Chat UI
