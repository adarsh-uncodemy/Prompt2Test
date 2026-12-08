# Prompt2Test

**Natural Language → Playwright Test Automation**

Convert plain-English instructions into Playwright scripts.  
Full MERN + AI + Playwright application.

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- An AI provider API key (OpenAI, Anthropic, etc.)

### 1. Clone / Unzip
```bash
cd prompt2test
```

### 2. Backend
```bash
cd server
npm install
cp .env.example .env   # edit with your MONGO_URI and AI_API_KEY
npm run dev
```

### 3. Frontend
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

### 4. Playwright browsers (once)
```bash
npx playwright install
```

## Project Structure

See the full documentation HTML for detailed explanations of every folder, command, API endpoint, security boundary and acceptance checklist.

## License
MIT
