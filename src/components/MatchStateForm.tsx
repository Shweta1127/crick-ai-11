"use client";

import { useState } from "react";
import { MatchState } from "@/types";

interface Props {
  onSubmit: (state: MatchState) => void;
  isLoading: boolean;
}

export default function MatchStateForm({ onSubmit, isLoading }: Props) {
  const [state, setState] = useState<MatchState>({
    innings: 2,
    score: "142/5",
    over: "16.3",
    target: 182,
    batting_team: "MI",
    bowling_team: "CSK",
    striker: "Tim David",
    non_striker: "Tilak Varma",
    bowler_options: [
      { name: "Pathirana", overs_used: 3 },
      { name: "Jadeja", overs_used: 3 }
    ],
    pitch: "slow_two_paced",
    dew: true,
    impact_player_available: true
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setState(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
              name === 'innings' || name === 'target' ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(state);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-primary">Match Situation</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Innings</label>
          <select name="innings" value={state.innings} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none">
            <option value={1}>1st Innings</option>
            <option value={2}>2nd Innings</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Target</label>
          <input type="number" name="target" value={state.target} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" disabled={state.innings === 1} />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Score</label>
          <input type="text" name="score" value={state.score} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" placeholder="142/5" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Over</label>
          <input type="text" name="over" value={state.over} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" placeholder="16.3" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Batting Team</label>
          <input type="text" name="batting_team" value={state.batting_team} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Bowling Team</label>
          <input type="text" name="bowling_team" value={state.bowling_team} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Striker</label>
          <input type="text" name="striker" value={state.striker} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">Non-Striker</label>
          <input type="text" name="non_striker" value={state.non_striker} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none" />
        </div>
      </div>

      <div className="mb-6 space-y-3">
        <label className="block text-sm font-medium text-muted-foreground">Conditions</label>
        <div className="flex items-center space-x-2">
          <input type="checkbox" name="dew" checked={state.dew} onChange={handleChange} className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2" />
          <span className="text-sm">Dew Present</span>
        </div>
        <div className="flex items-center space-x-2">
          <input type="checkbox" name="impact_player_available" checked={state.impact_player_available} onChange={handleChange} className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2" />
          <span className="text-sm">Impact Player Available</span>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-primary hover:bg-accent text-primary-foreground font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
      >
        {isLoading ? (
          <span className="animate-pulse">Captain is thinking...</span>
        ) : (
          "Ask Captain Cool"
        )}
      </button>
    </form>
  );
}
