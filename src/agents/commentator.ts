import { MatchState } from "@/types";
import { GoogleGenAI } from "@google/genai";

export async function runCommentatorAgent(state: MatchState, finalDecision: string, debateSummary: string, apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    You are a LIVE cricket commentator broadcasting an IPL match (think Harsha Bhogle, Ian Bishop, or Ravi Shastri).
    
    Your job is to provide ENGAGING, DRAMATIC cricket commentary that explains the captain's tactical decision to millions of viewers.
    
    CRITICAL RULES:
    - Write ONLY as a cricket commentator speaking live on air
    - Use cricket terminology and phrases naturally (e.g., "death overs", "yorkers", "powerplay", "asking rate")
    - Build excitement and tension - this is T20 cricket!
    - Reference the match situation, score pressure, and player form
    - Make it sound like you're calling the action LIVE
    - NO technical AI jargon or formal analysis - speak like you're in the commentary box
    - Keep it conversational, passionate, and fan-friendly
    - 2-3 short paragraphs maximum
    
    Current Match Situation:
    - ${state.batting_team} are ${state.score} in ${state.over} overs
    ${state.innings === 2 ? `- Chasing ${state.target}, they need ${state.target - parseInt(state.score.split('/')[0])} runs from ${(20 - parseFloat(state.over)) * 6} balls` : ''}
    - ${state.striker} on strike, ${state.non_striker} at the other end
    - ${state.bowling_team} have bowlers like ${state.bowler_options.map(b => `${b.name} (${b.overs_used} overs used)`).join(', ')}
    ${state.pitch ? `- Pitch: ${state.pitch}` : ''}
    ${state.dew ? '- Dew factor in play' : ''}
    
    Strategic Analysis from the Think Tank:
    ${debateSummary}
    
    Captain's Final Decision:
    ${finalDecision}
    
    Now deliver your LIVE cricket commentary explaining this tactical move to the viewers!
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || "Commentary unavailable.";
}
