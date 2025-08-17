# Gemini AI Chatbot Starter

A simple web + CLI chatbot using Google's Gemini API via `@google/generative-ai`.

## Features
- Secure backend proxy (Express) so API key is **not** exposed to the browser
- Basic web UI (HTML/CSS/JS)
- Optional CLI chat (`npm run cli`)
- Safety settings + generation config

## Getting Started

1. Install deps:
```bash
npm install
```
2. Create `.env` (already present in this repo example) and add:
```
GEMINI_API_KEY=YOUR_KEY_HERE
GEMINI_MODEL=gemini-1.5-flash
PORT=3000
```
3. Run server:
```bash
npm run dev
```
4. Open `index.html` in a local static server (or just open file, though CORS/fetch works since we call localhost:3000).

For a quick static server (optional):
```bash
npx serve .
```
Then browse to the page and chat.

## CLI Mode
```bash
npm run cli
```
Type messages; type `exit` to quit.

## Production Notes
- Never ship `.env` or real API keys to client.
- Consider rate limiting & auth on `/api/chat`.
- Add caching if needed.
- Add tests for prompt formatting.

## License
MIT
