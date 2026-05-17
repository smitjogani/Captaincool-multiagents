'use client';

import React, { useState } from 'react';
import { EngineResponse } from '@/lib/types';

interface TacticalDisplayProps {
  strategy: EngineResponse | null;
}

// 2D Coordinate Map of Fielding Positions on our graphical oval field
const FIELD_POSITIONS: Record<string, { x: number; y: number; label: string }> = {
  'wicket-keeper': { x: 50, y: 82, label: 'Wicket Keeper (WK)' },
  'slip': { x: 58, y: 84, label: 'First Slip' },
  'gully': { x: 68, y: 78, label: 'Gully' },
  'point': { x: 82, y: 64, label: 'Point' },
  'cover': { x: 76, y: 48, label: 'Cover' },
  'mid-off': { x: 62, y: 34, label: 'Mid Off' },
  'bowler': { x: 50, y: 30, label: 'Bowler ( bowler )' },
  'mid-on': { x: 38, y: 34, label: 'Mid On' },
  'mid-wicket': { x: 24, y: 48, label: 'Mid Wicket' },
  'square-leg': { x: 18, y: 64, label: 'Square Leg' },
  'fine-leg': { x: 32, y: 78, label: 'Fine Leg' },
  'third-man': { x: 88, y: 86, label: 'Third Man' },
  'deep-point': { x: 93, y: 60, label: 'Deep Point' },
  'deep-cover': { x: 86, y: 36, label: 'Deep Cover' },
  'long-off': { x: 68, y: 12, label: 'Long Off' },
  'long-on': { x: 32, y: 12, label: 'Long On' },
  'deep-mid-wicket': { x: 14, y: 36, label: 'Deep Mid Wicket' },
  'deep-square-leg': { x: 7, y: 60, label: 'Deep Square Leg' },
  'deep-fine-leg': { x: 12, y: 86, label: 'Deep Fine Leg' }
};

export default function TacticalDisplay({ strategy }: TacticalDisplayProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hoveredPosition, setHoveredPosition] = useState<string | null>(null);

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
      <div className="card" style={{ height: '100%', minHeight: '420px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--hairline)', backgroundColor: 'var(--canvas)', borderRadius: '16px' }}>
        {/* Beautiful holographic whiteboard sketch icon instead of the odd solid yellow icon */}
        <div style={{ width: '64px', height: '64px', border: '2px dashed var(--brand-blue-action)', borderRadius: '50%', marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f4ff', color: 'var(--brand-blue-action)' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>
        <p className="body-md" style={{ color: 'var(--ink-deep)', fontWeight: 600, fontSize: '16px' }}>Tactical Strategy Ready</p>
        <p className="body-sm" style={{ color: 'var(--stone)', textAlign: 'center', maxWidth: '320px', marginTop: '6px', lineHeight: 1.4 }}>
          Select a live Cricbuzz match, refine your key batsman/bowler settings, and hit <b>Initiate Engine</b> to visualize target field setups and strategist debates.
        </p>
      </div>
    );
  }

  // Active field positions array from strategy JSON (fallback to slip, cover, etc if missing)
  const activePositions = Array.isArray(strategy.fieldingPositions) 
    ? strategy.fieldingPositions.map(p => p.toLowerCase().trim()) 
    : ['slip', 'wicket-keeper', 'cover', 'mid-off', 'mid-on', 'fine-leg', 'point'];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
        <h2 className="display-sm" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink-deep)' }}>TACTICAL STRATEGY READOUT</h2>
        <button 
          onClick={toggleSpeech} 
          style={{ height: '36px', padding: '0 16px', fontSize: '12px', borderRadius: '9999px', backgroundColor: 'var(--brand-blue-action)', color: 'var(--on-dark)' }}
        >
          {isPlaying ? '■ STOP AUDIO' : '▶ PLAY AUDIO'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        
        {/* Dynamic Graphical Cricket Pitch Setup */}
        <div className="card" style={{ border: '1px solid var(--hairline)', padding: 'var(--spacing-md)', backgroundColor: 'var(--canvas)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid var(--hairline-soft)', paddingBottom: '8px' }}>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--brand-blue-action)', fontWeight: 700 }}>FIELD PLACEMENT VISUALIZER</span>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', backgroundColor: 'var(--pastel-teal)', color: '#0d9488', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
              {strategy.fieldingSetupName || 'Custom Fielding Setup'}
            </span>
          </div>

          {/* Interactive Graphical Lawn Oval Field */}
          <div style={{ position: 'relative', width: '100%', height: '340px', backgroundColor: '#e2f0d9', borderRadius: '12px', border: '1px solid #c5e1a5', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            
            {/* 30-Yard Circle Oval Ring */}
            <div style={{ position: 'absolute', width: '70%', height: '70%', borderRadius: '50%', border: '2px dashed rgba(197, 225, 165, 0.9)', pointerEvents: 'none' }} />

            {/* Central Wicket Pitch Strip */}
            <div style={{ position: 'absolute', width: '20px', height: '80px', backgroundColor: '#d7ccc8', border: '1px solid #bcaaa4', borderRadius: '2px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '4px 0', pointerEvents: 'none', zIndex: 1 }}>
              <div style={{ width: '100%', height: '2px', backgroundColor: '#ffffff' }} /> {/* Stumps */}
              <div style={{ width: '100%', height: '2px', backgroundColor: '#ffffff' }} /> {/* Stumps */}
            </div>

            {/* Active Fielder Dots */}
            {Object.entries(FIELD_POSITIONS).map(([posKey, pos]) => {
              const isActive = activePositions.includes(posKey);
              if (!isActive) return null;

              const isHovered = hoveredPosition === posKey;

              return (
                <div
                  key={posKey}
                  onMouseEnter={() => setHoveredPosition(posKey)}
                  onMouseLeave={() => setHoveredPosition(null)}
                  style={{
                    position: 'absolute',
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: isHovered ? 100 : 10,
                    cursor: 'pointer'
                  }}
                >
                  {/* Pulsing Dot */}
                  <div style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: 'var(--brand-yellow-deep)',
                    borderRadius: '50%',
                    border: '2px solid var(--ink-deep)',
                    boxShadow: isHovered ? '0 0 10px #ffb300' : 'none',
                    transition: 'all 0.2s ease'
                  }} />

                  {/* Fielder Label Tooltip */}
                  {isHovered && (
                    <div style={{
                      position: 'absolute',
                      bottom: '16px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--ink-deep)',
                      color: 'var(--on-dark)',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '10px',
                      fontFamily: 'var(--font-mono)',
                      whiteSpace: 'nowrap',
                      pointerEvents: 'none',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                    }}>
                      {pos.label}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bottom Legend */}
            <div style={{ position: 'absolute', bottom: '8px', left: '8px', fontSize: '9px', fontFamily: 'var(--font-mono)', color: '#558b2f' }}>
              * Hover over orange fielder dots to inspect positions
            </div>
          </div>
        </div>

        {/* Play Call Sticky Card */}
        <div className="card card-pastel-yellow" style={{ padding: 'var(--spacing-xl)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: 'var(--brand-yellow)', color: 'var(--ink-deep)', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>1. THE NEXT DECISION</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Live Action Call</span>
          </div>
          <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--ink-deep)', fontFamily: 'var(--font-text)', lineHeight: 1.4 }}>
            {strategy.nextDecision}
          </div>
        </div>

        {/* Commentator/Captain Reasoning Card */}
        <div className="card card-pastel-purple" style={{ padding: 'var(--spacing-xl)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: 'var(--surface-pricing-featured)', color: 'var(--brand-blue-action)', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>2. CAPTAIN STRATEGY REASONING</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Cricket Commentary Vernacular</span>
          </div>
          <div style={{ fontSize: '14px', color: 'var(--ink-deep)', fontFamily: 'var(--font-text)', lineHeight: 1.5 }}>
            {strategy.reasoning}
          </div>
        </div>

        {/* Dissenting Opinion Card */}
        <div className="card card-pastel-coral" style={{ padding: 'var(--spacing-xl)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>3. DEVIL'S ADVOCATE CRITIQUE</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Risk & Opposition Analysis</span>
          </div>
          <div style={{ fontSize: '14px', color: '#7f1d1d', fontFamily: 'var(--font-text)', lineHeight: 1.5 }}>
            {strategy.dissentingOpinion}
          </div>
        </div>

        {/* Synthesized Arbitration Card */}
        <div className="card card-pastel-teal" style={{ padding: 'var(--spacing-xl)', borderRadius: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
            <span style={{ backgroundColor: '#ccfbf1', color: '#0d9488', padding: '4px 10px', borderRadius: '9999px', fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>4. ARBITRATION RESOLUTION</span>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>Final Resolution Logic</span>
          </div>
          <div style={{ fontSize: '14px', color: '#115e59', fontFamily: 'var(--font-text)', lineHeight: 1.5 }}>
            {strategy.commanderReasoning}
          </div>
        </div>

      </div>
    </div>
  );
}
