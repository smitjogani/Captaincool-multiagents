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
      addLog("Data Analyst: Ingesting match context parameters...");
      addLog("Data Analyst: Searching web for latest pitch reports & stats...");
      
      const response = await fetch('/api/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('API error: ' + response.statusText);
      }

      addLog("Data Analyst: Grounds verified. Passing details to strategist...");
      addLog("Lead Strategist: Proposing main match decision strategy...");
      addLog("Devil's Advocate: Critiquing match decision for environmental risks...");
      addLog("Lead Strategist: Arbitration loop completed. Strategy compiled.");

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
    <div style={{ backgroundColor: 'var(--canvas)', minHeight: '100vh', position: 'relative' }}>
      {/* Miro Sticky Black Promo Strip */}
      <div style={{ backgroundColor: 'var(--ink-deep)', color: 'var(--on-dark)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '10px var(--spacing-md)', fontSize: '13px', fontWeight: 500, letterSpacing: '0.5px' }}>
        <span>TACTICAL MATCH WORKSPACE ACTIVE</span>
        <span style={{ backgroundColor: 'var(--brand-yellow)', color: 'var(--ink-deep)', fontSize: '10px', fontWeight: 600, padding: '2px 8px', borderRadius: '4px', marginLeft: '12px' }}>
          GEMINI 2.5 SYNCED
        </span>
      </div>

      {/* Miro Top Navigation Header */}
      <header style={{ height: '64px', borderBottom: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--spacing-xxl)', backgroundColor: 'var(--canvas)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="wordmark">CAPTAIN COOL</div>
        <nav style={{ display: 'flex', gap: '32px', fontSize: '14px', fontWeight: 500, color: 'var(--steel)' }}>
          <a style={{ color: 'var(--ink-deep)', textDecoration: 'none' }} href="#strategy-board">Workspace Board</a>
          <a style={{ textDecoration: 'none', color: 'inherit' }} href="#pricing">Multi-Agent System</a>
          <a style={{ textDecoration: 'none', color: 'inherit' }} href="#solutions">Developer Details</a>
        </nav>
        <div>
          <button style={{ height: '40px', padding: '0 20px', fontSize: '13px' }} onClick={() => document.getElementById('strategy-board')?.scrollIntoView({ behavior: 'smooth' })}>
            Access Workspace
          </button>
        </div>
      </header>
      
      {/* Miro Stark White Hero Band */}
      <section style={{ padding: '80px 0 60px 0', textAlign: 'center', backgroundColor: 'var(--canvas)', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            <h1 className="display-xl" style={{ marginBottom: 'var(--spacing-md)' }}>
              See how captains get great done.
            </h1>
            <p className="body-md" style={{ color: 'var(--slate)', fontSize: '19px', maxWidth: '640px', margin: '0 auto var(--spacing-xl) auto', lineHeight: 1.5 }}>
              Engineered on Google Gemini. A collaborative visual workspace where Data Analyst, Strategist, and Devil's Advocate agents align live cricket decisions.
            </p>
          </div>

          {/* Whiteboard stadium mockup illustration */}
          <div style={{ maxWidth: '960px', margin: '0 auto', padding: '8px', backgroundColor: 'var(--canvas)', border: '1px solid var(--hairline-soft)', borderRadius: '24px', boxShadow: 'rgba(5, 0, 56, 0.06) 0px 4px 12px 0px', position: 'relative' }}>
            <div style={{ width: '100%', height: '360px', borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
              <img src="/hero-bg.png" alt="Live Board Mockup" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
              <div style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: 'var(--brand-yellow)', color: 'var(--ink-deep)', padding: '6px 14px', borderRadius: '9999px', fontSize: '11px', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                WHITEBOARD: LIVE STADIUM INSIGHT
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Board Interactive Workspace Area */}
      <main id="strategy-board" style={{ padding: 'var(--spacing-section) 0', backgroundColor: 'var(--surface)' }}>
        <div className="container">
          {selectedMatch && (
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
              <MatchCenter match={selectedMatch} onStrike={onStrike} nonStrike={nonStrike} bowler={bowler} />
            </div>
          )}

          <div className="grid grid-2" style={{ alignItems: 'start' }}>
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
      </main>
      
      {/* Massive Miro Dark Footer */}
      <footer style={{ backgroundColor: 'var(--ink-deep)', color: 'var(--on-dark)', padding: 'var(--spacing-section) 0', marginTop: 'var(--spacing-section)' }}>
        <div className="container">
          <div className="grid grid-4" style={{ gap: 'var(--spacing-xxl)' }}>
            <div>
              <div className="wordmark" style={{ color: 'var(--on-dark)', marginBottom: 'var(--spacing-md)' }}>CAPTAIN COOL</div>
              <p className="body-sm" style={{ color: 'var(--stone)' }}>The AI-powered tactical strategist workspace for elite IPL cricket captains.</p>
            </div>
            <div>
              <h5 className="caption-uppercase" style={{ color: 'var(--on-dark)', marginBottom: 'var(--spacing-sm)' }}>Product</h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--stone)' }}>
                <span>Multi-Agent Flow</span>
                <span>Search Grounding</span>
                <span>Win Probabilities</span>
                <span>Context Caching</span>
              </div>
            </div>
            <div>
              <h5 className="caption-uppercase" style={{ color: 'var(--on-dark)', marginBottom: 'var(--spacing-sm)' }}>Integrations</h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--stone)' }}>
                <span>Cricbuzz Sync</span>
                <span>ESPN Cricinfo Scraper</span>
                <span>Web Speech API Voice</span>
                <span>Image Vision API</span>
              </div>
            </div>
            <div>
              <h5 className="caption-uppercase" style={{ color: 'var(--on-dark)', marginBottom: 'var(--spacing-sm)' }}>Google Hackathon</h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--stone)' }}>
                <span>Antigravity agentic IDE</span>
                <span>Gemini 2.5 Pro Model</span>
                <span>Gemini 2.5 Flash Model</span>
                <span>TypeScript / Next.js</span>
              </div>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'var(--spacing-xl)', marginTop: 'var(--spacing-xl)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'var(--stone)' }}>
            <span>© 2026 Captain Cool AI Workspace. All rights reserved.</span>
            <span>Built on Google Gemini Stack.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
