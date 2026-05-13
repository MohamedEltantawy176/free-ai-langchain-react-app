# Free AI Chat Web App

A full-stack AI web application built with:

- React.js + Vite
- Node.js + Express
- LangChain.js
- Ollama local AI models

This project runs completely free using local AI models without requiring OpenAI API credits.

---

# Features

- Modern React chat interface
- Express backend API
- LangChain integration
- Local AI with Ollama
- Responsive UI
- Free and offline capable

---

# Tech Stack

## Frontend

- React.js
- Vite

## Backend

- Node.js
- Express.js
- LangChain.js

## AI

- Ollama
- Llama 3.2

---

# Project Structure

```txt
free-ai-langchain-react-app/
│
├── client/
│   ├── src/
│   ├── package.json
│   └── .env
│
├── server/
│   ├── src/
│   ├── package.json
│   └── .env
│
├── package.json
└── README.md
```

---

# Requirements

Before running the project, install:

## 1. Node.js

Download:

https://nodejs.org

Install the LTS version.

Verify installation:

```bash
node -v
npm -v
```

Recommended:

```txt
Node.js 20+
npm 10+
```

---

## 2. Ollama

Download:

https://ollama.com/download

Verify installation:

```bash
ollama --version
```

---

# Step-by-Step Setup Guide

# Step 1 — Download or Clone the Project

## Option A — Download ZIP

Download the ZIP file and extract it.

## Option B — Clone from GitHub

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd free-ai-langchain-react-app
```

---

# Step 2 — Install Project Dependencies

Open terminal inside the project folder and run:

```bash
npm run install:all
```

This installs:

- frontend dependencies
- backend dependencies
- root dependencies

Wait until installation finishes.

---

# Step 3 — Create Environment Files

## Backend Environment File

Create:

```txt
server/.env
```

Add:

```env
PORT=5050
CLIENT_ORIGIN=http://localhost:5173
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.2:3b
```

---

## Frontend Environment File

Create:

```txt
client/.env
```

Add:

```env
VITE_API_URL=http://localhost:5050
```

---

# Step 4 — Download the AI Model

Run:

```bash
ollama pull llama3.2:3b
```

This downloads the AI model locally.

The first download may take several minutes.

---

# Step 5 — Start Ollama

Run:

```bash
ollama serve
```

Keep this terminal open.

---

# Step 6 — Test Ollama

Open another terminal and run:

```bash
ollama run llama3.2:3b
```

You should see something like:

```txt
>>> Send a message
```

Example:

```txt
>>> hello
```

If the AI responds, Ollama is working correctly.

Exit with:

```txt
Ctrl + C
```

---

# Step 7 — Run the Full Application

Inside the project folder run:

```bash
npm run dev
```

This starts:

- frontend
- backend

---

# Step 8 — Open the App

Frontend:

```txt
http://localhost:5173
```

Backend health check:

```txt
http://localhost:5050/api/health
```

Expected backend response:

```json
{
  "ok": true,
  "service": "free-ai-langchain-react-server"
}
```

---

# How the App Works

```txt
User Message
   ↓
React Frontend
   ↓
Express Backend
   ↓
LangChain
   ↓
Ollama Local AI
   ↓
AI Response
   ↓
Frontend Chat UI
```

---

# Useful Commands

## Install dependencies

```bash
npm run install:all
```

---

## Run full project

```bash
npm run dev
```

---

## Run only frontend

```bash
npm run dev --prefix client
```

---

## Run only backend

```bash
npm run dev --prefix server
```

---

## Build frontend

```bash
npm run build --prefix client
```

---

# Common Problems

## `ollama: command not found`

Ollama is not installed.

Install from:

https://ollama.com/download

---

## Cannot connect to Ollama

Make sure Ollama is running:

```bash
ollama serve
```

Test:

```txt
http://127.0.0.1:11434
```

Expected:

```txt
Ollama is running
```

---

## Frontend cannot connect to backend

Check:

```txt
client/.env
```

Must contain:

```env
VITE_API_URL=http://localhost:5050
```

---

## Backend not working

Check:

```txt
server/.env
```

Must contain:

```env
PORT=5050
CLIENT_ORIGIN=http://localhost:5173
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.2:3b
```

Restart backend after changing `.env`.

---
