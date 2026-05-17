'use client';

import React, { useState } from 'react';
import { EngineResponse } from '@/lib/types';

interface TacticalDisplayProps {
  strategy: EngineResponse | null;
}

export default function TacticalDisplay({ strategy }: TacticalDisplayProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleSpeech = () => {
    if (!strategy) return;
    
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(strategy.commanderReasoning || strategy.reasoning);
    utterance.onend = () => setIsPlaying(false);
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  if (!strategy) {
    return (
      <div className="card" style={{ height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--hairline)', backgroundColor: 'var(--surface-soft)' }}>
        <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--brand-yellow)', borderRadius: '12px', marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>⚡</div>
        <p className="body-md" style={{ color: 'var(--steel)', fontWeight: 500 }}>Ready for Match Strategy</p>
        <p className="body-sm" style={{ color: 'var(--stone)', textAlign: 'center', maxWidth: '280px', marginTop: '4px' }}>Submit live scores or select a match from the Match Center to orchestrate the captain debate.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
        <h2 className="display-sm" style={{ fontSize: '22px' }}>TACTICAL READOUT</h2>
        <button 
          onClick={toggleSpeech} 
          style={{ height: '36px', padding: '0 16px', fontSize: '12px' }}
        >
          {isPlaying ? '■ STOP AUDIO' : '▶ READ ALOUD'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        {/* Final Play Call - Canary Yellow Sticky */}
        <div className="card card-pastel-yellow" style={{ padding: 'var(--spacing-xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: 'var(--brand-yellow)', color: 'var(--ink-deep)', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>FINAL DECISION</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Active Strategic Call</span>
          </div>
          <div style={{ fontSize: '18px', fontWeight: 500, color: 'var(--ink-deep)', fontFamily: 'var(--font-text)', lineHeight: 1.4 }}>
            {strategy.nextDecision}
          </div>
        </div>

        {/* Lead Strategist Play Proposal - Purple/Blue Sticky */}
        <div className="card card-pastel-purple" style={{ padding: 'var(--spacing-xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: 'var(--surface-pricing-featured)', color: 'var(--brand-blue-action)', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>STRATEGIST PROPOSAL</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Lead Captain Agent</span>
          </div>
          <div style={{ fontSize: '15px', color: 'var(--ink-deep)', fontFamily: 'var(--font-text)', lineHeight: 1.5 }}>
            {strategy.reasoning}
          </div>
        </div>

        {/* Devil's Advocate Critique - Coral Sticky */}
        <div className="card card-pastel-coral" style={{ padding: 'var(--spacing-xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>DEVIL'S ADVOCATE CRITIQUE</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Risk & Friction Analyst</span>
          </div>
          <div style={{ fontSize: '15px', color: '#7f1d1d', fontFamily: 'var(--font-text)', lineHeight: 1.5 }}>
            {strategy.dissentingOpinion}
          </div>
        </div>

        {/* Arbitration Resolution - Teal Sticky */}
        <div className="card card-pastel-teal" style={{ padding: 'var(--spacing-xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: '#ccfbf1', color: '#0d9488', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>COMMANDER'S RESOLUTION</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Final Synthesized Decision</span>
          </div>
          <div style={{ fontSize: '15px', color: '#115e59', fontFamily: 'var(--font-text)', lineHeight: 1.5 }}>
            {strategy.commanderReasoning}
          </div>
        </div>
      </div>
    </div>
  );
}
