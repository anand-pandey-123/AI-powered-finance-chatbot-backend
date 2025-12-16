# 🤖 AI‑Powered Finance Chatbot (Backend)

An **AI‑powered finance chatbot backend** built with **Node.js and Express**, designed to act as a virtual finance assistant. The system answers personal finance queries related to **budgeting, savings, EMIs, credit cards, and basic investing** using AI reasoning combined with rule‑based validation.

## Features

- AI‑powered conversational finance assistant
- Context‑aware responses for follow‑up questions
- Handles queries on:

  - Budgeting
  - Savings
  - Credit cards
  - EMIs & loans
  - Basic investing concepts

- REST API based architecture

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/anand-pandey-123/AI-powered-finance-chatbot-backend.git
cd AI-powered-finance-chatbot-backend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Configure environment variables

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=<your_key>
PORT=<port>
MONGODB_URL=<DB_URL>
JWT_SECRET=<YOUR_SECRET>
```

## ▶️ Running the Server

```bash
npm run dev
```

Server will run at:

```
http://localhost:<YOUR_PORT>
```

---

## 📡 API Endpoints

### 🔹 Health Check

```http
GET /ping
```

Response:

```json
{ "message": "pong" }
```

---

### 🔹 Chat Endpoint

```http
POST /api/v1/chats/chat
```
