---
title: "Building Captain Cool 🏏: A Multi-Agent IPL Cricket Strategist with Google Gemini"
published: false
description: "How I built an agentic AI cricket strategist using Google Gemini and Next.js to simulate IPL captaincy decisions."
tags: ai, nextjs, gemini, webdev
# cover_image: https://your-cover-image-url.com/image.png
---

> *"What would Dhoni do here?"*  

Have you ever watched an intense IPL cricket match and wondered how elite captains like MS Dhoni, Rohit Sharma, or Hardik Pandya make those high-pressure tactical decisions? I decided to explore that question by building **Captain Cool**, an agentic AI cricket strategist. 

Instead of relying on a single AI prompt to guess the right move, Captain Cool uses a **multi-agent orchestration system** where different AI personas debate the best tactical call internally. Given a live match situation, the system analyzes data, proposes a strategy, challenges it, and then makes the final call.

Here's a deep dive into how I built it using the **Google Gemini ecosystem** and **Next.js**.

---

## 🚀 Overview

Captain Cool is designed to act like a virtual IPL captain. It provides:

- 🎯 The next tactical decision
- 🧠 Cricket-style reasoning
- ⚔️ Internal debate between AI agents
- 📊 Data-backed match intelligence
- 🏟️ Context-aware strategic planning

By leveraging multiple AI agents, the system avoids the "hallucination" trap of single-prompt AI and creates robust, well-thought-out strategies.

---

## 🏗️ System Architecture

I built Captain Cool using a modern **Next.js App Router** full-stack architecture. The backend API routes act as the orchestrator, utilizing the **Google Gemini SDK** (`@google/genai`) to facilitate a debate flow between four specialized AI personas.

Here is a high-level view of the architecture:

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

## 🤖 The Multi-Agent Design

The magic happens through four independent Gemini agents, each powered by `gemini-2.5-flash`. They each have their own system prompt and reasoning style. 

This isn't just one prompt pretending to be multiple people; it's a genuinely collaborative workflow.

### 1. 📊 Stats Analyst Agent
* **Responsibility**: Analyzes matchups, strike-rate analysis, venue bias, and win probability using mock cricket APIs (tools).
* **Powered By**: Gemini 2.5 Flash

### 2. 🧠 Strategist Agent
* **Responsibility**: Acts like the captain. It makes bowling changes, field placements, and impact player decisions. It consumes the Stats Analyst's report to formulate an initial plan.

### 3. ⚔️ Devil’s Advocate Agent
* **Responsibility**: Aggressively challenges the Strategist's proposed decision. This agent prevents one-dimensional thinking and unsafe tactical calls by highlighting risks (e.g., *"If he misses the yorker with dew, it goes for 6"*).

### 4. 🎙️ Commentary Agent
* **Responsibility**: Converts the final AI reasoning into TV commentary style, making the decision engaging and easy to understand for fans.

---

## 🔄 The Agentic Debate Flow

So, what happens when a user inputs a match situation (score, overs, target, batsmen, pitch conditions) via the UI? Here is the step-by-step workflow:

1. **Information Gathering**: The **Stats Agent** queries mock APIs for player stats, matchup history, and weather conditions, summarizing them into an intelligence report.
2. **Initial Proposal**: The **Strategist Agent** reads the report and proposes an initial tactical move.
3. **The Pushback**: The **Devil’s Advocate Agent** critiques the Strategist's move, pointing out potential flaws.
4. **The Revision**: The **Strategist Agent** reviews the critique and either defends its original plan or pivots to a safer strategy.
5. **The Hype**: The **Commentary Agent** synthesizes the final call into an engaging, broadcast-style summary.
6. **Visualization**: On the frontend, `Framer Motion` animations step the user through this internal debate, showing exactly how the AI arrived at its conclusion.

---

## 🛠️ The Tech Stack

To bring this to life, I used:

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, Framer Motion, and Lucide Icons. The UI is built with a premium dark theme.
- **Backend**: Next.js API Routes for the orchestration logic.
- **AI Integration**: Google Gemini SDK (`@google/genai`), utilizing the `gemini-2.5-flash` model. It’s incredibly fast and cost-effective, which is perfect for multi-step agentic workflows.
- **Tools**: Mock data integrations giving the agents access to player stats, matchups, pitch conditions, and weather.

## Wrapping Up

Building Captain Cool was a fascinating experiment in multi-agent orchestration. By breaking down a complex problem (cricket strategy) into specialized roles, the AI agents collectively produce much smarter and safer decisions than a single generic prompt ever could. 

The `gemini-2.5-flash` model was particularly impressive, handling the multi-step debate with very low latency, making the frontend experience feel snappy and responsive.

Have you built any multi-agent systems? Let me know in the comments! 👇
