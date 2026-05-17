'use client';

import React, { useState } from 'react';
import OmniInput from './components/OmniInput';
import TacticalDisplay from './components/TacticalDisplay';
import MatchCenter from './components/MatchCenter';
import TerminalLog from './components/TerminalLog';
import { MultimodalPayload, EngineResponse } from '@/lib/types';

export default function Home() {
  const [strategy, setStrategy] = useState<EngineResponse | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Live match state
  const [selectedMatch, setSelectedMatch] = useState<any | null>(null);
  const [onStrike, setOnStrike] = useState('');
  const [nonStrike, setNonStrike] = useState('');
  const [bowler, setBowler] = useState('');

  const handleMatchSelect = (match: any, strikePlayer: string, nonStrikePlayer: string, bowlPlayer: string) => {
    setSelectedMatch(match);
    setOnStrike(strikePlayer);
    setNonStrike(nonStrikePlayer);
    setBowler(bowlPlayer);
  };

  const handleStrategyRequest = async (payload: MultimodalPayload) => {
    setIsLoading(true);
    setLogs([]);
    setStrategy(null);

    const addLog = (msg: string) => setLogs(prev => prev.concat(msg));

    try {
      addLog("Agent 1 (Data Analyst): Ingesting OmniPayload (Text/URL/Image)...");
      addLog("Agent 1 (Data Analyst): Grounding live state via Google Search...");
      
      const response = await fetch('/api/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('API error: ' + response.statusText);
      }

      addLog("Agent 1 (Data Analyst): Compilation report synced.");
      addLog("Agent 2 (Lead Strategist): Executing win probability function call tool...");
      addLog("Agent 2 (Lead Strategist): Proposing initial tactical match strategy...");
      addLog("Agent 3 (Devil's Advocate): Objecting based on environmental conditions...");
      addLog("Agent 2 (Lead Strategist): Resolving conflict, finalizing response...");

      const data: EngineResponse = await response.json();
      setStrategy(data);
      addLog("Process complete. Strategy generated.");

    } catch (error: any) {
      addLog("Error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <nav style={{ height: '56px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'absolute', top: 0, width: '100%', zIndex: 10 }}>
        <div className="wordmark">CAPTAIN COOL</div>
      </nav>
      
      <div style={{ position: 'relative', width: '100%', height: '400px', backgroundColor: '#000000', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src="/hero-bg.png" alt="Captain Cool Stadium" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
        <div style={{ position: 'relative', zIndex: 5, textAlign: 'center' }}>
          <h1 className="display-xl mb-md">THE TACTICAL ADVANTAGE</h1>
          <p className="body-md" style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto' }}>
            A multi-agent match strategist analyzing live conditions, engineered with Google Gemini.
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: 'var(--spacing-xl)' }}>
        {selectedMatch && (
          <div style={{ marginBottom: 'var(--spacing-xl)' }}>
            <MatchCenter match={selectedMatch} onStrike={onStrike} nonStrike={nonStrike} bowler={bowler} />
          </div>
        )}

        <div className="grid grid-2">
          <div>
            <OmniInput onSubmit={handleStrategyRequest} onMatchSelect={handleMatchSelect} isLoading={isLoading} />
            <div className="mt-xl">
              <TerminalLog logs={logs} />
            </div>
          </div>

          <div>
            <TacticalDisplay strategy={strategy} />
          </div>
        </div>
      </div>
      
      <footer style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center', marginTop: 'var(--spacing-section)' }}>
        <div className="wordmark" style={{ color: 'var(--muted)' }}>CAPTAIN COOL</div>
        <p className="body-sm mt-md" style={{ color: 'var(--muted-soft)' }}>Powered by Google Gemini 2.5</p>
      </footer>
    </>
  );
}
