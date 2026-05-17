# Captain Cool 🏏
## The Multi-Agent IPL Match Strategist Built on Google Gemini

> *"What would Dhoni do here?"*  

Captain Cool is an agentic AI cricket strategist that simulates how elite IPL captains think under pressure. Given a live match situation, the system debates internally using multiple Gemini-powered agents before making the next tactical call.

---

## 🚀 Overview

Captain Cool is a multi-agent AI orchestration system built entirely on the Google Gemini ecosystem and Next.js. The platform acts like a virtual IPL captain and provides:

- 🎯 The next tactical decision
- 🧠 Cricket-style reasoning
- ⚔️ Internal debate between AI agents
- 📊 Data-backed match intelligence
- 🏟️ Context-aware strategic planning

The system mimics real captaincy decisions from leaders like MS Dhoni, Rohit Sharma, and Hardik Pandya.

---

## 🏗️ System Architecture

Captain Cool employs a modern Next.js App Router full-stack architecture, utilizing Google's Gemini SDK (`@google/genai`) to orchestrate a debate flow between four specialized AI personas.

```text
                     ┌────────────────────┐
                     │  Next.js Frontend  │
                     │  (Match State UI)  │
                     └─────────┬──────────┘
                               │ POST /api/strategize
                               ▼
                  ┌─────────────────────────┐
                  │   Next.js API Route     │
                  │   (Debate Orchestrator) │
                  └─────────┬───────────────┘
                            │
       ┌────────────────────┼────────────────────┐
       ▼                    ▼                    ▼
 ┌──────────────┐   ┌──────────────┐   ┌────────────────┐
 │ Stats Agent  │   │ Strategist   │   │ Devil's        │
 │              │   │ Agent        │   │ Advocate Agent │
 └──────┬───────┘   └──────┬───────┘   └────────┬───────┘
        │                  │                    │
        ▼                  ▼                    ▼
   Mock Tools        Tactical Plan       Counter Arguments
(Cricket, Weather)
        └────────────────┬────────────────┘
                         ▼
              ┌──────────────────┐
              │ Commentary Agent │
              └────────┬─────────┘
                       ▼
              Human-style Response
```

---

## 🤖 Multi-Agent Design

The system uses four independent Gemini agents (`gemini-2.5-flash`), each with its own system prompt and reasoning style.

### 1. 📊 Stats Analyst Agent
**Responsibility**: Analyzes matchups, strike-rate analysis, venue bias, and win probability using mock cricket APIs.
**Powered By**: Gemini 2.5 Flash

### 2. 🧠 Strategist Agent
**Responsibility**: Acts like the captain. Makes bowling changes, field placements, and impact player decisions. Consumes the Stats Analyst's report to formulate an initial plan.

### 3. ⚔️ Devil’s Advocate Agent
**Responsibility**: Challenges the Strategist's proposed decision. This agent prevents one-dimensional thinking and unsafe tactical calls by proposing counter-arguments and risks.

### 4. 🎙️ Commentary Agent
**Responsibility**: Converts AI reasoning into TV commentary style, making the final decision engaging and easy to understand for fans.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, Framer Motion, Lucide Icons.
- **Backend**: Next.js API Routes.
- **AI Integration**: Google Gemini SDK (`@google/genai`), using the `gemini-2.5-flash` model for high-speed, cost-effective inference.
- **Tools**: Mock data integrations for player stats, matchups, pitch conditions, and weather.

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/captain-cool.git
cd captain-cool
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your Google Gemini API key:
```env
GOOGLE_API_KEY=your_gemini_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🔄 Agentic Debate Flow Walkthrough

This is NOT a single prompt pretending to be multiple agents. The workflow (`src/workflows/debate-flow.ts`) is genuinely collaborative:

1. **Match State Received**: The user inputs the match state (score, overs, target, batsmen, pitch conditions) via the UI.
2. **Stats Agent Gathering**: The `Stats Agent` queries mock APIs for player stats, matchup history, and weather conditions, summarizing them into a report.
3. **Strategist Proposal**: The `Strategist Agent` reads the report and proposes an initial tactical move.
4. **Devil’s Advocate Pushback**: The `Devil’s Advocate Agent` aggressively challenges the Strategist's move, pointing out flaws (e.g. "If he misses the yorker with dew, it goes for 6").
5. **Strategist Revision**: The `Strategist Agent` reviews the critique and either defends the original plan or pivots to a safer strategy.
6. **Commentary Synthesis**: The `Commentary Agent` writes a hype, TV-style summary of the final call.
7. **UI Visualization**: `Framer Motion` steps through the debate on the frontend, showing the user exactly how the AI arrived at its conclusion.

---

## 📝 License

MIT License