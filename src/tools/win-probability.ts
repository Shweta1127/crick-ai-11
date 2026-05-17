import { MatchState } from "@/types";

export async function calculateWinProbability(state: MatchState) {
  // A mock algorithm to calculate win probability based on the match state
  const { score, target, over } = state;
  
  try {
    const [runsStr, wicketsStr] = score.split("/");
    const runs = parseInt(runsStr);
    const wickets = parseInt(wicketsStr);
    
    const [oversCompleted, ballsCompleted] = over.split(".").map(Number);
    const totalBallsBowled = oversCompleted * 6 + (ballsCompleted || 0);
    const ballsRemaining = 120 - totalBallsBowled;
    
    const runsRequired = target - runs;
    const requiredRunRate = (runsRequired / ballsRemaining) * 6;
    const currentRunRate = (runs / totalBallsBowled) * 6;
    
    // Simplistic logic for mock purposes
    let battingTeamProb = 50;
    
    if (requiredRunRate > 12) battingTeamProb -= 20;
    else if (requiredRunRate < 8) battingTeamProb += 20;
    
    if (wickets > 6) battingTeamProb -= 25;
    else if (wickets < 3) battingTeamProb += 15;
    
    // Cap between 1 and 99
    battingTeamProb = Math.max(1, Math.min(99, battingTeamProb));
    
    return {
      battingTeamProbability: battingTeamProb,
      bowlingTeamProbability: 100 - battingTeamProb,
      comment: requiredRunRate > 10 ? "Steep chase ahead" : "Game in the balance"
    };
  } catch (e) {
    return {
      battingTeamProbability: 50,
      bowlingTeamProbability: 50,
      comment: "Unable to calculate. Data format error."
    };
  }
}
