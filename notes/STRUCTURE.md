# Lead Sync + Notes System

## Overview
A simple full-stack application that fetches leads from a mock API, allows users to add notes, and generates AI summaries locally.

## Architecture

### Backend (`/server`)
- **Node.js + Express**: Handles API requests.
- **Persistence**: `leads_data.json` stores notes and summaries.
- **Mock AI**: `POST /api/generate-summary` simulates AI logic by extracting key words (to avoid API keys requirement for this test).

### Frontend (`/client`)
- **React + Vite**: Fast, modern frontend.
- **Styling**: Vanilla CSS (`index.css`) for a clean, custom look without heavy frameworks.
- **Integration**: Fetches from backend, displays in a table, opens modal for notes.

## How to Run

### 1. Start Backend
```bash
cd server
npm install
npm start
# Runs on http://localhost:5000
```

### 2. Start Frontend
```bash
cd client
npm install
npm run dev
# Open the URL shown (usually http://localhost:5173)
```

## Features
- **Fetch Leads**: From jsonplaceholder.
- **Add Notes**: Persisted to JSON file.
- **AI Summary**: Generates a short summary of your note (Simulated).
