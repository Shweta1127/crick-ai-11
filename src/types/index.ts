export interface MatchState {
  innings: number;
  score: string; // e.g. "142/5"
  over: string; // e.g. "16.3"
  target: number;
  batting_team: string;
  bowling_team: string;
  striker: string;
  non_striker: string;
  bowler_options: BowlerOption[];
  pitch: string; // e.g. "slow_two_paced"
  dew: boolean;
  impact_player_available: boolean;
}

export interface BowlerOption {
  name: string;
  overs_used: number;
}

export interface AgentDebate {
  stats_analysis?: string;
  strategist_plan?: string;
  devils_advocate_critique?: string;
  strategist_revision?: string;
  commentary?: string;
}

export interface StrategizeResponse {
  decision: string;
  confidence: number;
  debate: AgentDebate;
}
