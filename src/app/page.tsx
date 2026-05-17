"use client";

import { useState } from "react";
import MatchStateForm from "@/components/MatchStateForm";
import DebateVisualizer from "@/components/DebateVisualizer";
import { MatchState, StrategizeResponse } from "@/types";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<StrategizeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (state: MatchState) => {
    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch("/api/strategize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to strategize.");
      }

      setResponse(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-500">
          Captain Cool 🏏
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          The Multi-Agent IPL Match Strategist Built on Google Gemini
        </p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <MatchStateForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        <div className="lg:col-span-7">
          {error && (
            <div className="bg-destructive/20 border border-destructive text-destructive-foreground p-4 rounded-xl mb-6">
              <h3 className="font-bold">Error</h3>
              <p>{error}</p>
            </div>
          )}

          {!response && !isLoading && !error && (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-border rounded-xl text-muted-foreground">
              <div className="text-6xl mb-4">🤔</div>
              <h3 className="text-xl font-bold mb-2">Awaiting Situation</h3>
              <p>Enter the match state and ask Captain Cool for the next tactical move.</p>
            </div>
          )}

          {isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 border border-border rounded-xl bg-card">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
              <h3 className="text-xl font-bold text-primary animate-pulse">Captain is thinking...</h3>
              <p className="text-muted-foreground mt-2">Analyzing stats and debating strategy with agents.</p>
            </div>
          )}

          {response && !isLoading && (
            <div className="space-y-6">
              <div className="bg-card p-6 rounded-xl border border-primary/30 shadow-[0_0_20px_rgba(37,99,235,0.1)]">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-primary">Final Decision</h2>
                  <div className="flex items-center space-x-2 bg-secondary px-3 py-1 rounded-full">
                    <span className="text-sm font-bold text-secondary-foreground">Confidence:</span>
                    <span className="text-amber-500 font-extrabold">{response.confidence}%</span>
                  </div>
                </div>
                <p className="text-lg text-card-foreground font-medium leading-relaxed">
                  {response.decision}
                </p>
              </div>

              <DebateVisualizer debate={response.debate} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
