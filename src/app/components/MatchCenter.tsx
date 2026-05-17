import React from 'react';

interface MatchCenterProps {
  match: any;
  onStrike: string;
  nonStrike: string;
  bowler: string;
}

export default function MatchCenter({ match, onStrike, nonStrike, bowler }: MatchCenterProps) {
  if (!match) return null;

  return (
    <div className="card" style={{ border: '1px solid var(--hairline)', padding: 'var(--spacing-lg)', backgroundColor: 'var(--canvas)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)', borderBottom: '1px solid var(--hairline-soft)', paddingBottom: 'var(--spacing-xs)' }}>
        <h4 className="caption-uppercase" style={{ color: 'var(--ink-deep)', margin: 0 }}>Live Match Board</h4>
        <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>ESPNCricinfo / Cricbuzz Grounding</div>
      </div>

      {/* Main Scorecard */}
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
        <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--steel)', marginBottom: 'var(--spacing-xs)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {match.venue || 'International Arena'}
        </div>
        <h2 className="display-md" style={{ fontSize: '28px', margin: '0 0 var(--spacing-xs) 0', fontWeight: 600, color: 'var(--ink-deep)' }}>
          {match.teams}
        </h2>
        <div style={{ fontSize: '22px', fontFamily: 'var(--font-mono)', color: 'var(--brand-blue-action)', fontWeight: 700, marginBottom: 'var(--spacing-xs)' }}>
          {match.liveScore}
        </div>
        <div style={{ fontSize: '13px', fontFamily: 'var(--font-text)', color: 'var(--slate)', fontStyle: 'italic', marginBottom: 'var(--spacing-md)' }}>
          {match.status}
        </div>
      </div>

      {/* Live Bowler & Over Details */}
      <div className="grid grid-2" style={{ gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)', backgroundColor: 'var(--surface)', border: '1px solid var(--hairline)', padding: '16px', borderRadius: '12px' }}>
        <div>
          <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--brand-blue-action)', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 600 }}>Over & Run-Rate Progress</div>
          <div style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--ink-deep)' }}>
            {match.overDetails || 'Calculating over-by-over analysis...'}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--brand-blue-action)', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 600 }}>Bowler Spell / Figures</div>
          <div style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--ink-deep)' }}>
            {match.bowlerDetails || 'Fetching bowler spells...'}
          </div>
        </div>
      </div>

      {/* Team Roster & Selections */}
      <div className="grid grid-2" style={{ gap: 'var(--spacing-lg)' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--hairline)', paddingBottom: 'var(--spacing-xs)', marginBottom: 'var(--spacing-sm)' }}>
            <span className="caption-uppercase" style={{ fontSize: '11px', color: 'var(--ink-deep)', fontWeight: 600 }}>Batting Squad</span>
            <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>WHITEBOARD STICKIES HIGHLIGHT</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {match.battingSquad.map((player: string) => {
              const isStrike = player === onStrike;
              const isNonStrike = player === nonStrike;
              
              let bg = 'transparent';
              let border = '1px solid transparent';
              if (isStrike) {
                bg = 'var(--pastel-yellow)';
                border = '1px solid var(--brand-yellow)';
              } else if (isNonStrike) {
                bg = 'var(--pastel-rose)';
                border = '1px solid rgba(255, 100, 80, 0.2)';
              }

              return (
                <div 
                  key={player} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '8px 12px', 
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: bg,
                    border: border,
                    borderRadius: '8px',
                    color: isStrike || isNonStrike ? 'var(--ink-deep)' : 'var(--slate)'
                  }}
                >
                  <span style={{ fontWeight: isStrike || isNonStrike ? 500 : 400 }}>{player}</span>
                  {isStrike && <span style={{ fontSize: '9px', color: 'var(--brand-yellow-deep)', fontWeight: 600 }}>★ STRIKE</span>}
                  {isNonStrike && <span style={{ fontSize: '9px', color: '#ff6b6b', fontWeight: 600 }}>☆ NON-STRIKE</span>}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--hairline)', paddingBottom: 'var(--spacing-xs)', marginBottom: 'var(--spacing-sm)' }}>
            <span className="caption-uppercase" style={{ fontSize: '11px', color: 'var(--ink-deep)', fontWeight: 600 }}>Bowling Squad</span>
            <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--steel)' }}>ACTIVE BOWLER HIGHLIGHT</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {match.bowlingSquad.map((player: string) => {
              const isActive = player === bowler;
              
              let bg = 'transparent';
              let border = '1px solid transparent';
              if (isActive) {
                bg = 'var(--pastel-teal)';
                border = '1px solid rgba(66, 255, 180, 0.3)';
              }

              return (
                <div 
                  key={player} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '8px 12px', 
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: bg,
                    border: border,
                    borderRadius: '8px',
                    color: isActive ? 'var(--ink-deep)' : 'var(--slate)'
                  }}
                >
                  <span style={{ fontWeight: isActive ? 500 : 400 }}>{player}</span>
                  {isActive && <span style={{ fontSize: '9px', color: '#0d9488', fontWeight: 600 }}>☉ BOWLING</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
