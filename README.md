# ⚖️ LexiBot — AI-Powered Legal Chatbot

A production-ready full-stack legal chatbot built with **React + Vite**, **Express**, **MongoDB**, and **Grok AI (xAI)**. Features real-time streaming responses, JWT authentication, persistent chat history, and intelligent legal topic categorization — with a clean light blue & white UI.

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure signup/login with bcrypt password hashing
- 💬 **Streaming Chat** — Real-time Grok AI responses with typing effect (SSE)
- 📚 **Legal Categorization** — Auto-detects Criminal, Civil, Corporate, Family, Property law
- 🗂️ **Chat History** — Persistent sessions in MongoDB with collapsible sidebar
- 🧠 **Context Memory** — Maintains conversation context per session (last 10 messages)
- 🛡️ **Security** — Rate limiting, input validation, prompt injection prevention
- 🌤️ **Light Blue & White Theme** — Clean professional design, fully responsive
- 📝 **Markdown Rendering** — Rich formatted responses with tables, code blocks, lists
- 💡 **Topic Suggestions** — Quick-start legal topic buttons on welcome screen
- 🗑️ **Session Management** — Create, load, delete conversations

---

## 🧱 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18 + Vite + TypeScript      |
| Styling    | Tailwind CSS (light blue & white) |
| Backend    | Node.js + Express                 |
| AI         | Grok AI via xAI API (streaming)   |
| Database   | MongoDB + Mongoose                |
| Auth       | JWT + bcryptjs                    |
| Streaming  | Server-Sent Events (SSE)          |

---

## 📁 Project Structure

```
lexibot/
├── package.json              # Root — run both services together
├── README.md
│
├── backend/
│   ├── server.js             # Express app, CORS, rate limiting
│   ├── .env.example
│   ├── package.json
│   ├── models/
│   │   ├── User.js           # User schema (bcrypt hashed password)
│   │   └── ChatSession.js    # Session + Message embedded schemas
│   ├── routes/
│   │   ├── auth.js           # POST /signup, /login · GET /me
│   │   └── chat.js           # POST /chat (SSE), GET /history, session CRUD
│   ├── middleware/
│   │   ├── auth.js           # JWT protect middleware
│   │   └── validation.js     # express-validator + prompt injection filter
│   └── config/
│       └── openai.js         # Grok client (xAI), system prompt, category detection
│
└── frontend/
    ├── index.html
    ├── vite.config.ts
    ├── tailwind.config.js    # Light blue & white design tokens
    ├── package.json
    └── src/
        ├── main.tsx
        ├── App.tsx            # View router: landing → auth → chat
        ├── index.css          # Global styles, markdown, animations
        ├── types/index.ts     # TypeScript interfaces + category constants
        ├── context/AuthContext.tsx  # JWT auth state with persistence
        ├── hooks/useChat.ts   # SSE streaming + session management
        ├── lib/{api.ts, utils.ts}
        └── components/
            ├── LandingPage.tsx   # Hero, stats, topics, CTA
            ├── AuthPage.tsx      # Login + Signup toggle
            ├── Sidebar.tsx       # Chat history, collapsible
            ├── ChatWindow.tsx    # Messages + welcome screen
            ├── MessageBubble.tsx # Markdown rendering
            ├── ChatInput.tsx     # Auto-resize + suggestions
            └── HowItWorks.tsx    # Info modal
```

---

## ⚙️ Setup & Installation

### Prerequisites

- **Node.js 18+**
- **MongoDB** — local install or [MongoDB Atlas](https://cloud.mongodb.com) (free tier)
- **Grok API Key** — get one at [console.x.ai](https://console.x.ai)

---

### 1. Install Dependencies

```bash
# From the project root
npm install
npm run install:all
```

---

### 2. Configure Environment Variables

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lexibot
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
GROK_API_KEY=xai-your-grok-api-key-here
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

> **MongoDB Atlas**: Replace `MONGODB_URI` with:
> `mongodb+srv://username:password@cluster.mongodb.net/lexibot`

> **Grok API Key**: Sign up at [console.x.ai](https://console.x.ai), create an API key, and paste it as `GROK_API_KEY`.

---

### 3. Run the App

```bash
# From the root — starts backend (:5000) and frontend (:5173) together
npm run dev
```

Or separately:

```bash
# Terminal 1
npm run dev:backend

# Terminal 2
npm run dev:frontend
```

Open **http://localhost:5173** in your browser.

---

## 🔌 API Reference

### Auth Endpoints

| Method | Endpoint            | Body                       | Description             |
|--------|---------------------|----------------------------|-------------------------|
| POST   | `/api/auth/signup`  | `{name, email, password}`  | Create account          |
| POST   | `/api/auth/login`   | `{email, password}`        | Login, returns JWT      |
| GET    | `/api/auth/me`      | —                          | Get current user        |

### Chat Endpoints *(all require `Authorization: Bearer <token>`)*

| Method | Endpoint                 | Body                        | Description                       |
|--------|--------------------------|-----------------------------|-----------------------------------|
| POST   | `/api/chat`              | `{message, sessionId?}`     | Send message, SSE stream response |
| GET    | `/api/chat/history`      | —                           | All user sessions (with preview)  |
| GET    | `/api/chat/session/:id`  | —                           | Full session with all messages    |
| DELETE | `/api/chat/session/:id`  | —                           | Soft-delete a session             |

### SSE Stream Format

```
data: {"type":"session","sessionId":"abc123"}
data: {"type":"chunk","content":"Based on"}
data: {"type":"chunk","content":" your question..."}
data: {"type":"done","sessionId":"abc123"}
```

---

## 🗄️ MongoDB Schemas

**User**
```js
{ name, email, password (bcrypt), createdAt, lastLogin }
```

**ChatSession**
```js
{
  userId,       // ref → User
  title,        // Auto-generated from first message
  category,     // criminal_law | civil_law | corporate_law | family_law | property_law | general
  messages: [{
    role,       // user | assistant | system
    content,
    category,
    timestamp
  }],
  isActive,     // false = soft deleted
  createdAt, updatedAt
}
```

---

## 🛡️ Security Features

| Feature                   | Detail                                              |
|---------------------------|-----------------------------------------------------|
| Rate Limiting             | 100 req/15min global · 10/15min auth · 20/min chat  |
| Input Validation          | express-validator on all endpoints                  |
| Prompt Injection Filter   | Regex-based jailbreak detection                     |
| Password Hashing          | bcrypt salt rounds = 12                             |
| JWT Expiry                | 7 days                                              |
| Security Headers          | X-Content-Type-Options, X-Frame-Options, XSS        |
| CORS                      | Restricted to FRONTEND_URL origin                   |
| Body Size Limit           | 10kb max · 2000 char message limit                  |

---

## 🚀 Production Deployment

### Frontend — Vercel / Netlify

```bash
cd frontend && npm run build
# Deploy the dist/ folder
```

Add env var: `VITE_API_URL=https://your-api.com/api`

Update `src/lib/api.ts`:
```ts
baseURL: import.meta.env.VITE_API_URL || '/api'
```

### Backend — Railway / Render / Fly.io

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=<strong-64-char-random-string>
GROK_API_KEY=xai-...
FRONTEND_URL=https://your-frontend.com
```

---

## 🎨 Design System

| Token          | Value                  |
|----------------|------------------------|
| Primary        | `#2563eb` (Blue 600)   |
| Background     | `#ffffff` (White)      |
| Page bg        | `#f0f7ff` (Blue 25)    |
| Surface        | `#eff6ff` (Blue 50)    |
| Border         | `#bfdbfe` (Blue 200)   |
| Text primary   | `#172554` (Blue 950)   |
| Text secondary | `#3d6b9e`              |
| Font           | Inter (sans-serif)     |
| Mono font      | JetBrains Mono         |

---

## 📝 Legal Disclaimer

LexiBot provides legal **information** for educational purposes only. It does not constitute legal advice and does not create an attorney-client relationship. Always consult a qualified attorney for specific legal matters.

---

## 📄 License

MIT License — free for personal and commercial use.
#   L e x i B o t - L e g a l _ C h a t b o t  
 