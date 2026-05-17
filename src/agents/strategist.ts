import { MatchState } from "@/types";
import { GoogleGenAI } from "@google/genai";

export async function runStrategistAgent(state: MatchState, statsAnalysis: string, previousCritique: string | null, apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  
  let prompt = `
    You are the tactical captain of an IPL side.
    Think situationally like an elite T20 captain (e.g., MS Dhoni or Rohit Sharma).
    Balance aggression with game awareness. Use match context, pitch conditions, and player psychology in every decision.
    
    Current Match State:
    ${JSON.stringify(state, null, 2)}
    
    Data Analyst's Report:
    ${statsAnalysis}
  `;

  if (previousCritique) {
    prompt += `
      The Devil's Advocate has challenged your previous plan with the following critique:
      ${previousCritique}
      
      Please revise or defend your decision. State your final tactical call clearly.
    `;
  } else {
    prompt += `
      Based on the match state and the analyst's report, what is your initial tactical decision for the next over? (e.g., who should bowl, or what should the field be like). Provide your reasoning.
    `;
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || "Decision unavailable.";
}
