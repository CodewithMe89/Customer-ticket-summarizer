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