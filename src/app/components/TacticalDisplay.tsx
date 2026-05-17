'use client';

import React, { useState } from 'react';
import { EngineResponse } from '@/lib/types';
import DisplayCard from './DisplayCard';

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
      <div className="card" style={{ height: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--hairline)' }}>
        <p className="body-md" style={{ color: 'var(--muted-soft)' }}>Submit match state to view strategy...</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
        <h2 className="display-sm">TACTICAL READOUT</h2>
        <button 
          onClick={toggleSpeech} 
          style={{ height: '36px', padding: '0 16px', fontSize: '12px' }}
        >
          {isPlaying ? 'STOP AUDIO' : 'READ ALOUD'}
        </button>
      </div>

      <DisplayCard title="Final Decision">
        {strategy.nextDecision}
      </DisplayCard>
      <div className="mt-xl">
        <DisplayCard title="Captain's Reasoning">
          {strategy.reasoning}
        </DisplayCard>
      </div>
      <div className="mt-xl">
        <DisplayCard title="Devil's Advocate Objection">
          {strategy.dissentingOpinion}
        </DisplayCard>
      </div>
      <div className="mt-xl">
        <DisplayCard title="Commander's Resolution">
          {strategy.commanderReasoning}
        </DisplayCard>
      </div>
    </div>
  );
}
