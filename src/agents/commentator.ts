import { MatchState } from "@/types";
import { GoogleGenAI } from "@google/genai";

export async function runCommentatorAgent(state: MatchState, finalDecision: string, debateSummary: string, apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    You are a passionate cricket commentator (like Harsha Bhogle or Ian Bishop).
    Explain the current strategy and the captain's final decision on live TV. 
    Avoid technical AI terminology. Make the reasoning engaging, fan-friendly, and easy to understand.
    Capture the tension and excitement of the IPL.
    
    Current Match State:
    ${JSON.stringify(state, null, 2)}
    
    The Debate and Final Decision:
    ${debateSummary}
    
    Final Captain's Call:
    ${finalDecision}
    
    Provide the commentary script (1-2 paragraphs max).
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || "Commentary unavailable.";
}
