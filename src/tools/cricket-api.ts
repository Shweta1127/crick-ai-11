// Mock Cricket API Tools

export async function getPlayerStats(playerName: string) {
  // Mock data for player stats
  const stats: Record<string, any> = {
    "Tim David": {
      role: "Batter",
      strikeRate: 165.4,
      weakness: "Pace off the ball, wide yorkers",
      recentForm: "Good",
    },
    "Tilak Varma": {
      role: "Batter",
      strikeRate: 142.8,
      weakness: "Short balls directed at the body",
      recentForm: "Excellent",
    },
    "Pathirana": {
      role: "Bowler",
      economy: 7.8,
      strikeRate: 14.2,
      specialty: "Slingy yorkers, death overs",
    },
    "Jadeja": {
      role: "Bowler",
      economy: 7.2,
      strikeRate: 22.1,
      specialty: "Control, sliding deliveries",
    },
    "Russell": {
      role: "Batter",
      strikeRate: 174.0,
      weakness: "Wide yorkers, turning ball",
      recentForm: "Destructive",
    }
  };

  return stats[playerName] || { role: "Unknown", info: "Stats not available" };
}

export async function getMatchup(batter: string, bowler: string) {
  // Mock matchup data
  if (batter === "Tim David" && bowler === "Jadeja") {
    return {
      runs: 45,
      balls: 22,
      dismissals: 0,
      advantage: "Batter",
    };
  }
  
  if (batter === "Tim David" && bowler === "Pathirana") {
    return {
      runs: 12,
      balls: 15,
      dismissals: 2,
      advantage: "Bowler",
    };
  }

  return { runs: 20, balls: 15, dismissals: 1, advantage: "Neutral" };
}

export async function getPitchConditions(venue: string) {
  return {
    type: "slow_two_paced",
    turn: "Minimal",
    bounce: "Variable",
    parScore: 165,
  };
}
