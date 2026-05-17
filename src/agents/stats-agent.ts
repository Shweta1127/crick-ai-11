import { MatchState } from "@/types";
import { getPlayerStats, getMatchup, getPitchConditions } from "@/tools/cricket-api";
import { calculateWinProbability } from "@/tools/win-probability";
import { getWeatherConditions } from "@/tools/weather";
import { GoogleGenAI } from "@google/genai";

export async function runStatsAgent(state: MatchState, apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  
  // 1. Gather all data
  const strikerStats = await getPlayerStats(state.striker);
  const bowler1Stats = state.bowler_options[0] ? await getPlayerStats(state.bowler_options[0].name) : null;
  const bowler2Stats = state.bowler_options[1] ? await getPlayerStats(state.bowler_options[1].name) : null;
  
  const matchup1 = state.bowler_options[0] ? await getMatchup(state.striker, state.bowler_options[0].name) : null;
  const matchup2 = state.bowler_options[1] ? await getMatchup(state.striker, state.bowler_options[1].name) : null;

  const pitch = await getPitchConditions(state.pitch);
  const weather = await getWeatherConditions("Stadium");
  const winProb = await calculateWinProbability(state);

  const context = `
    Match State: ${JSON.stringify(state, null, 2)}
    Striker Stats: ${JSON.stringify(strikerStats)}
    Bowler 1 (${state.bowler_options[0]?.name}) Stats: ${JSON.stringify(bowler1Stats)}
    Bowler 2 (${state.bowler_options[1]?.name}) Stats: ${JSON.stringify(bowler2Stats)}
    Matchup 1: ${JSON.stringify(matchup1)}
    Matchup 2: ${JSON.stringify(matchup2)}
    Pitch: ${JSON.stringify(pitch)}
    Weather: ${JSON.stringify(weather)}
    Win Probability: ${JSON.stringify(winProb)}
  `;

  const prompt = `
    You are an IPL data analyst.
    Your job is to analyze matchups, pitch conditions, phase-specific batting and bowling performance, and suggest statistically optimal decisions.
    Review the following raw data and provide a concise, data-driven summary of the current situation. Focus on the key matchups and conditions that the Strategist should consider.
    
    Data:
    ${context}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || "Analysis unavailable.";
}
