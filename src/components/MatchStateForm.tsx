"use client";

import { useState, useEffect } from "react";
import { MatchState, BowlerOption } from "@/types";

interface Props {
  onSubmit: (state: MatchState) => void;
  isLoading: boolean;
}

export default function MatchStateForm({ onSubmit, isLoading }: Props) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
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
    pitch: "",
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

  const handleBowlerChange = (index: number, field: keyof BowlerOption, value: string | number) => {
    setState(prev => {
      const newBowlers = [...prev.bowler_options];
      newBowlers[index] = { ...newBowlers[index], [field]: value };
      return { ...prev, bowler_options: newBowlers };
    });
  };

  const addBowler = () => {
    setState(prev => ({
      ...prev,
      bowler_options: [...prev.bowler_options, { name: "", overs_used: 0 }]
    }));
  };

  const removeBowler = (index: number) => {
    setState(prev => ({
      ...prev,
      bowler_options: prev.bowler_options.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(state);
  };

  if (!mounted) {
    return (
      <div className="bg-card p-6 rounded-xl border border-border shadow-lg h-[600px] flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading form...</div>
      </div>
    );
  }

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
        <div className="flex justify-between items-center">
          <label className="block text-sm font-medium text-muted-foreground">Bowler Options</label>
          <button type="button" onClick={addBowler} className="text-xs bg-primary/20 text-primary px-3 py-1.5 rounded-lg hover:bg-primary/30 transition-colors font-medium">
            + Add Bowler
          </button>
        </div>
        <div className="space-y-2">
          {state.bowler_options.map((bowler, index) => (
            <div key={index} className="flex space-x-2 items-center">
              <input
                type="text"
                value={bowler.name}
                onChange={(e) => handleBowlerChange(index, 'name', e.target.value)}
                placeholder="Bowler Name"
                className="flex-1 bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none"
              />
              <div className="relative">
                <input
                  type="number"
                  value={bowler.overs_used}
                  onChange={(e) => handleBowlerChange(index, 'overs_used', Number(e.target.value))}
                  placeholder="Overs"
                  title="Overs Used"
                  className="w-24 bg-input border border-border rounded-lg p-2 pr-2 focus:ring-2 focus:ring-primary outline-none"
                  min="0"
                  max="4"
                  step="0.1"
                />
              </div>
              <button
                type="button"
                onClick={() => removeBowler(index)}
                className="text-muted-foreground hover:text-red-500 p-2 transition-colors flex items-center justify-center rounded-lg hover:bg-red-500/10"
                title="Remove Bowler"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6 space-y-3">
        <label className="block text-sm font-medium text-muted-foreground">Conditions</label>
        <div className="mb-3">
          <label className="block text-xs text-muted-foreground mb-1">Pitch Type (Optional)</label>
          <select name="pitch" value={state.pitch} onChange={handleChange} className="w-full bg-input border border-border rounded-lg p-2 focus:ring-2 focus:ring-primary outline-none">
            <option value="">Unknown / Neutral</option>
            <option value="batting_friendly">Batting Friendly (Flat)</option>
            <option value="slow_two_paced">Slow & Two-Paced</option>
            <option value="spin_friendly">Spin Friendly (Turning track)</option>
            <option value="seam_friendly">Seam/Swing Friendly (Green top)</option>
          </select>
        </div>
        <div className="flex items-center space-x-2 pt-1">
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
