import { NextResponse } from 'next/server';
import { runDebateFlow } from '@/workflows/debate-flow';
import { MatchState } from '@/types';

export const maxDuration = 60; // Allow 60s for multiple agent calls

export async function POST(req: Request) {
  try {
    const state: MatchState = await req.json();
    
    // In production, you might want to use process.env.GOOGLE_API_KEY
    // But we'll allow passing it or falling back to env.
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'GOOGLE_API_KEY is not set in environment variables.' },
        { status: 500 }
      );
    }

    const result = await runDebateFlow(state, apiKey);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during the strategize flow.' },
      { status: 500 }
    );
  }
}
