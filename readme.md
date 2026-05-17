# Captain Cool 🏏
## *"What Would Dhoni Do?"* – An AI That Thinks Like an IPL Captain

> **16.3 overs. 40 runs needed. 5 wickets down. Dew setting in. Who do you bowl?**

Welcome to **Captain Cool** – the multi-agent AI cricket strategist that doesn't just *guess* the next move, it **debates** it like a real IPL think tank. Built entirely on Google Gemini and Next.js, this system simulates how elite captains like MS Dhoni, Rohit Sharma, and Hardik Pandya make split-second tactical decisions under immense pressure.

No single AI prompt. No shortcuts. Just four specialized AI agents arguing, challenging, and refining strategy until they reach the perfect call.

---

## 🚀 What Makes This Different?

This isn't your typical "AI predicts cricket" tool. Captain Cool is a **genuine multi-agent orchestration system** where AI personas with different roles debate each other in real-time:

- 🎯 **The Analyst** crunches numbers, matchups, and win probabilities
- 🧠 **The Strategist** proposes the tactical move (bowling change, field placement, impact player)
- ⚔️ **The Devil's Advocate** tears it apart, exposing risks and flaws
- 🎙️ **The Commentator** translates the final decision into engaging, broadcast-style cricket commentary

**The result?** Strategic decisions that are data-backed, battle-tested through internal debate, and explained like you're watching it live on Star Sports.

---

## 🏗️ System Architecture

Captain Cool employs a modern Next.js App Router full-stack architecture, utilizing Google's Gemini SDK (`@google/genai`) to orchestrate a debate flow between four specialized AI personas.

```text
                        ┌─────────────────────────┐
                        │   Next.js Frontend      │
                        │   (Match State UI)      │
                        └───────────┬─────────────┘
                                    │
                            POST /api/strategize
                                    │
                                    ▼
                        ┌─────────────────────────┐
                        │   Next.js API Route     │
                        │  (Debate Orchestrator)  │
                        └───────────┬─────────────┘
                                    │
                ┌───────────────────┼───────────────────┐
                │                   │                   │
                ▼                   ▼                   ▼
        ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
        │ 📊 Stats      │   │ 🧠 Strategist │   │ ⚔️  Devil's   │
        │    Analyst    │──▶│               │◀──│    Advocate   │
        └───────────────┘   └───────┬───────┘   └───────────────┘
                                    │
                              Debate Loop
                                    │
                                    ▼
                            ┌───────────────┐
                            │ 🎙️ Commentary │
                            │     Agent     │
                            └───────┬───────┘
                                    │
                                    ▼
                        ┌─────────────────────────┐
                        │  ⚡ CAPTAIN'S CALL      │
                        │  (Live Commentary)      │
                        ├─────────────────────────┤
                        │  📊 Stats Analysis      │
                        │  🧠 Strategist Plan     │
                        │  ⚔️  Devil's Critique   │
                        │  🔄 Captain's Response  │
                        └─────────────────────────┘
```

---

## 🤖 Meet the AI Think Tank

Each agent is an independent Gemini 2.5 Flash instance with its own personality, system prompt, and reasoning style. They don't just *pretend* to debate – they actually do.

### 1. 📊 **The Stats Analyst** – *"Let me pull up the numbers..."*
Dives into matchups, strike rates, venue history, and win probability. Uses mock cricket APIs to gather intelligence. Think Harsha Bhogle with a spreadsheet.

### 2. 🧠 **The Strategist** – *"Here's what we're doing..."*
The captain. Makes the call on bowling changes, field placements, and impact player substitutions. Reads the Analyst's report and crafts the initial plan.

### 3. ⚔️ **The Devil's Advocate** – *"But what if he misses the yorker?"*
The skeptic. Aggressively challenges every decision, exposing risks and edge cases. Prevents overconfidence and one-dimensional thinking. The voice of caution in the dressing room.

### 4. 🎙️ **The Commentator** – *"And here's the captain's call..."*
Transforms cold AI logic into passionate, broadcast-style cricket commentary. Makes the strategy feel alive, like you're watching it unfold on live TV.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, Framer Motion for buttery-smooth animations, Lucide Icons
- **Backend**: Next.js API Routes orchestrating the multi-agent debate
- **AI Powerhouse**: Google Gemini SDK (`@google/genai`) with `gemini-2.5-flash` – blazing fast, cost-effective, perfect for multi-step agentic workflows
- **Mock Tools**: Cricket APIs for player stats, matchups, pitch analysis, and weather conditions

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

## 🔄 How the Debate Actually Works

This is **NOT** a single prompt pretending to be multiple agents. The workflow (`src/workflows/debate-flow.ts`) is genuinely collaborative – each agent runs independently and responds to the others:

### The Flow:
1. **📥 Match State Input** – User enters the live situation: score, overs, target, batsmen, pitch, dew factor
2. **📊 Intelligence Gathering** – Stats Agent queries mock APIs for player form, matchup history, weather conditions
3. **🧠 Initial Strategy** – Strategist reads the intel and proposes a tactical move
4. **⚔️ The Challenge** – Devil's Advocate tears it apart: *"If he misses the yorker with dew, it's going for six!"*
5. **🔄 The Revision** – Strategist either defends the plan or pivots to something safer
6. **🎙️ The Broadcast** – Commentator synthesizes everything into engaging, TV-style cricket commentary
7. **✨ Visual Storytelling** – Frontend uses Framer Motion to animate the debate step-by-step, showing users exactly how the AI reached its decision

**The result?** Decisions that feel thoughtful, battle-tested, and explained like you're in the commentary box.

---

## 📝 License

MIT License
