---
title: "Building Captain Cool 🏏: A Multi-Agent IPL Cricket Strategist with Google Gemini"
published: false
description: "How I built an agentic AI cricket strategist using Google Gemini and Next.js to simulate IPL captaincy decisions."
tags: ai, nextjs, gemini, webdev
# cover_image: https://your-cover-image-url.com/image.png
---

> **16.3 overs. 40 runs needed. 5 wickets down. Dew setting in. Who do you bowl?**

If you've ever watched an intense IPL cricket match and wondered how elite captains like MS Dhoni, Rohit Sharma, or Hardik Pandya make those split-second tactical decisions under immense pressure, you're not alone. I decided to explore that question by building **Captain Cool** – an agentic AI cricket strategist that doesn't just *guess* the right move, it **debates** it.

Instead of relying on a single AI prompt to spit out an answer, Captain Cool uses a **multi-agent orchestration system** where different AI personas argue, challenge, and refine strategy internally before making the final call. Think of it as a virtual IPL think tank powered by Google Gemini.

Here's how I built it.

---

## 🚀 The Problem with Single-Prompt AI

Most AI cricket tools follow a simple pattern:
1. User inputs match situation
2. AI generates a response
3. Done

But that's not how real captains think. Elite captains don't make decisions in isolation – they consult with coaches, analyze data, consider risks, and debate options before committing to a strategy.

**Captain Cool replicates that process** using four specialized AI agents that genuinely collaborate:

- 🎯 **The Stats Analyst** – Crunches numbers, matchups, and win probabilities
- 🧠 **The Strategist** – Proposes the tactical move (bowling change, field placement, impact player)
- ⚔️ **The Devil's Advocate** – Tears it apart, exposing risks and flaws
- 🎙️ **The Commentator** – Translates the final decision into engaging, broadcast-style cricket commentary

The result? Strategic decisions that are data-backed, battle-tested through internal debate, and explained like you're watching it live on Star Sports.

---

## 🏗️ System Architecture

I built Captain Cool using a modern **Next.js 15 App Router** full-stack architecture. The backend API routes act as the orchestrator, utilizing the **Google Gemini SDK** (`@google/genai`) to facilitate a debate flow between the four specialized AI personas.

Here's the high-level architecture:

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
        │ 📊 Stats      │   │ 🧠 Strategist │   │ ⚔️ Devil's    │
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
                ┌───────────────────────────────────┐
                │       ⚡ CAPTAIN'S CALL          |                │                                   │
                │  Strategic Decision & Reasoning   │
                │                                   │
                ├───────────────────────────────────┤
                │  📊 Stats Analysis                │
                │  🧠 Strategist                    │
                │  ⚔️ Devil's Advocate              │
                │  🔄 Captain's Response            │
                │                                   │
                │  Decision Confidence: 90%         │
                │  Win Probability: 45%             │
                └───────────────────────────────────┘
```

---

## 🤖 The Multi-Agent Design

The magic happens through four independent Gemini agents, each powered by `gemini-2.5-flash`. They each have their own system prompt and reasoning style. 

**This isn't just one prompt pretending to be multiple people** – it's a genuinely collaborative workflow where each agent runs independently and responds to the others.

### 1. 📊 **The Stats Analyst** – *"Let me pull up the numbers..."*

This agent is the data nerd. It analyzes:
- Player matchups (how has the striker performed against this bowler?)
- Strike rates and recent form
- Venue bias (does this ground favor batting or bowling?)
- Win probability calculations

It uses mock cricket APIs to gather intelligence and summarizes everything into a report for the Strategist. Think Harsha Bhogle with a spreadsheet.

### 2. 🧠 **The Strategist** – *"Here's what we're doing..."*

The captain. This agent reads the Stats Analyst's report and makes the call:
- Which bowler to bring on
- Field placement adjustments
- Whether to use the impact player

It crafts the initial tactical plan based on data and cricket intuition.

### 3. ⚔️ **The Devil's Advocate** – *"But what if he misses the yorker?"*

The skeptic. This agent's job is to **aggressively challenge** the Strategist's proposed decision:
- *"If he misses the yorker with dew, it's going for six!"*
- *"What if the batsman targets the short boundary?"*
- *"You're gambling on a bowler who's already gone for 40 runs?"*

This prevents one-dimensional thinking and unsafe tactical calls. It's the voice of caution in the dressing room.

### 4. 🎙️ **The Commentator** – *"And here's the captain's call..."*

After the debate, this agent synthesizes the final decision into **engaging, broadcast-style cricket commentary**. It transforms cold AI logic into passionate, fan-friendly explanations that make the strategy feel alive – like you're watching it unfold on live TV.

---

## 🔄 The Agentic Debate Flow

So, what happens when a user inputs a match situation (score, overs, target, batsmen, pitch conditions) via the UI? Here's the step-by-step workflow:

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

## 🛠️ The Tech Stack

To bring this to life, I used:

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, Framer Motion for buttery-smooth animations, Lucide Icons
- **Backend**: Next.js API Routes for the orchestration logic
- **AI Powerhouse**: Google Gemini SDK (`@google/genai`) with `gemini-2.5-flash` – blazing fast, cost-effective, perfect for multi-step agentic workflows
- **Mock Tools**: Cricket APIs for player stats, matchups, pitch analysis, and weather conditions

---

## 💡 Key Learnings

### 1. **Multi-Agent Systems Produce Better Decisions**
By breaking down a complex problem (cricket strategy) into specialized roles, the AI agents collectively produce much smarter and safer decisions than a single generic prompt ever could.

### 2. **Gemini 2.5 Flash is Perfect for Agentic Workflows**
The `gemini-2.5-flash` model was particularly impressive. It handled the multi-step debate with very low latency, making the frontend experience feel snappy and responsive. Plus, it's cost-effective enough to run multiple agent calls per request without breaking the bank.

### 3. **Debate Creates Trust**
Users don't just get an answer – they see the *reasoning process*. The Devil's Advocate challenging the Strategist makes the final decision feel more credible and well-thought-out.

### 4. **Commentary Makes AI Relatable**
The Commentator agent was a game-changer. Instead of dry, technical explanations, users get passionate, broadcast-style cricket commentary that makes the strategy feel alive and engaging.

---

## 🎯 What's Next?

Captain Cool is just the beginning. Here are some ideas I'm exploring:

- **Real-time match integration** – Connect to live IPL APIs for actual match data
- **Historical analysis** – Train on past IPL matches to improve decision accuracy
- **User feedback loop** – Let users rate decisions and fine-tune agent prompts
- **Voice commentary** – Use text-to-speech to make the Commentator agent truly come alive

---

## 🏏 Try It Yourself

The code is open source! Check out the [GitHub repo](https://github.com/Shweta1127/crick-ai-11) and give it a spin. I'd love to hear your feedback and ideas.

Have you built any multi-agent systems? What challenges did you face? Let me know in the comments! 👇

---

**P.S.** If you're a cricket fan and an AI enthusiast, this project is a fun way to explore agentic workflows. And if you're not a cricket fan... well, maybe this will convert you. 😄
