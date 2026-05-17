import { MatchState, StrategizeResponse } from "@/types";
import { runStatsAgent } from "@/agents/stats-agent";
import { runStrategistAgent } from "@/agents/strategist";
import { runDevilsAdvocateAgent } from "@/agents/devil-advocate";
import { runCommentatorAgent } from "@/agents/commentator";

export async function runDebateFlow(state: MatchState, apiKey: string): Promise<StrategizeResponse> {
  // 1. Stats Agent Gathers Insights
  const statsAnalysis = await runStatsAgent(state, apiKey);

  // 2. Strategist Proposes Plan
  const initialPlan = await runStrategistAgent(state, statsAnalysis, null, apiKey);

  // 3. Devil's Advocate Challenges Plan
  const critique = await runDevilsAdvocateAgent(state, statsAnalysis, initialPlan, apiKey);

  // 4. Strategist Revises/Defends
  const finalPlan = await runStrategistAgent(state, statsAnalysis, critique, apiKey);

  // 5. Commentary Synthesis
  const debateSummary = `
    Initial Plan: ${initialPlan}
    Devil's Advocate Critique: ${critique}
  `;
  const commentary = await runCommentatorAgent(state, finalPlan, debateSummary, apiKey);

  // Parse confidence out of final plan if possible (mocking a generic 85 for now)
  const confidence = 85; 

  return {
    decision: finalPlan,
    confidence,
    debate: {
      stats_analysis: statsAnalysis,
      strategist_plan: initialPlan,
      devils_advocate_critique: critique,
      strategist_revision: finalPlan,
      commentary: commentary,
    }
  };
}
