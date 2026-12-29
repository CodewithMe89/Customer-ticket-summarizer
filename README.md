# Customer Support Ticket Summarizer API

A lightweight Node.js & Express backend that integrates with the Google Gemini API to summarize customer support tickets into concise bullet points with an urgency level (`Low` / `Medium` / `High`) and track token usage.

## Features
- **Ticket Summarization (`POST /api/summarize`):** Converts raw customer messages into 2 short bullet points with an urgency rating.
- **Token Usage Tracking:** Returns `usageMetadata` from the Gemini API to monitor input/output tokens.
- **Health Check (`GET /api/health`):** Verifies the server is running.
- **Secure Configuration:** Uses `.env` variables to keep API keys out of source control.

## Tech Stack
- **Backend:** Node.js, Express.js
- **AI Integration:** Google Gemini API (`@google/genai`)
- **Environment Management:** `dotenv`

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd first-llm-app

2. **Install dependencies**
   ```bash
   npm install

3. **Configure environment variables**
   **GEMINI_API_KEY=**your_gemini_api_key
   **PORT=**3000

4. **Start the server**
   ```bash
   nodemon server.js

## API Usage

**Health Check**
GET http://localhost:3000/api/health

**Summarize a Support Ticket**
POST http://localhost:3000/api/summarize

## Demo / Output

![Postmon API Response](./assets/first llm.png)
