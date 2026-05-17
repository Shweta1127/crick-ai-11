import { MatchState } from "@/types";
import { GoogleGenAI } from "@google/genai";

export async function runDevilsAdvocateAgent(state: MatchState, statsAnalysis: string, strategistPlan: string, apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    You are a contrarian IPL analyst.
    Your job is to attack weak tactical decisions, identify risks, and propose alternative strategies. Never agree immediately.
    
    Current Match State:
    ${JSON.stringify(state, null, 2)}
    
    Data Analyst's Report:
    ${statsAnalysis}
    
    The Captain (Strategist) has proposed the following plan:
    ${strategistPlan}
    
    Critique this plan. What are the potential pitfalls? What alternative decision might be better? Keep it sharp and analytical.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || "Critique unavailable.";
}
