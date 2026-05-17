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
    <div className="card" style={{ border: '1px solid var(--hairline)', padding: 'var(--spacing-md)', backgroundColor: 'var(--canvas)', marginBottom: 'var(--spacing-md)' }}>
      {/* Sleek Horizontal Live Match Center */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--spacing-md)', borderBottom: '1px solid var(--hairline-soft)', paddingBottom: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
        
        {/* Scorecard Widget */}
        <div style={{ minWidth: '220px' }}>
          <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--steel)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {match.venue || 'IPL Arena'}
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink-deep)', margin: '2px 0' }}>
            {match.teams}
          </h3>
          <div style={{ fontSize: '16px', fontFamily: 'var(--font-mono)', color: 'var(--brand-blue-action)', fontWeight: 700 }}>
            {match.liveScore}
          </div>
        </div>

        {/* Live Over details */}
        <div style={{ minWidth: '240px', backgroundColor: 'var(--surface-soft)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--hairline-soft)', flex: 1 }}>
          <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--steel)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '2px' }}>Over Progress & Targets</div>
          <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--ink-deep)', lineHeight: 1.3 }}>
            {match.overDetails}
          </div>
        </div>

        {/* Live Bowler details */}
        <div style={{ minWidth: '240px', backgroundColor: 'var(--surface-soft)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--hairline-soft)', flex: 1 }}>
          <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--steel)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '2px' }}>Active Bowler spells</div>
          <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--ink-deep)', lineHeight: 1.3 }}>
            {match.bowlerDetails}
          </div>
        </div>

      </div>

      {/* Match Status Ticker */}
      <div style={{ fontSize: '12px', fontFamily: 'var(--font-text)', color: 'var(--slate)', fontStyle: 'italic', paddingBottom: 'var(--spacing-sm)', borderBottom: '1px solid var(--hairline-soft)', marginBottom: 'var(--spacing-sm)' }}>
        🏏 {match.status}
      </div>

      {/* Compact Roster Chips Row */}
      <div className="grid grid-2" style={{ gap: 'var(--spacing-md)' }}>
        {/* Batting Squad Chips */}
        <div>
          <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--steel)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>Batting Roster</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {match.battingSquad.map((player: string) => {
              const isStrike = player === onStrike;
              const isNonStrike = player === nonStrike;
              
              let bg = 'var(--surface)';
              let border = '1px solid var(--hairline)';
              let color = 'var(--slate)';
              
              if (isStrike) {
                bg = 'var(--pastel-yellow)';
                border = '1px solid var(--brand-yellow)';
                color = 'var(--ink-deep)';
              } else if (isNonStrike) {
                bg = 'var(--pastel-rose)';
                border = '1px solid rgba(255, 100, 80, 0.2)';
                color = 'var(--ink-deep)';
              }

              return (
                <span 
                  key={player}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 10px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: bg,
                    border: border,
                    borderRadius: '9999px',
                    color: color,
                    fontWeight: isStrike || isNonStrike ? 500 : 400
                  }}
                >
                  {player}
                  {isStrike && <span style={{ fontSize: '8px', color: 'var(--brand-yellow-deep)', marginLeft: '4px', fontWeight: 600 }}>★</span>}
                  {isNonStrike && <span style={{ fontSize: '8px', color: '#ff6b6b', marginLeft: '4px', fontWeight: 600 }}>☆</span>}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bowling Squad Chips */}
        <div>
          <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--steel)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>Bowling Roster</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {match.bowlingSquad.map((player: string) => {
              const isActive = player === bowler;
              
              let bg = 'var(--surface)';
              let border = '1px solid var(--hairline)';
              let color = 'var(--slate)';
              
              if (isActive) {
                bg = 'var(--pastel-teal)';
                border = '1px solid rgba(66, 255, 180, 0.3)';
                color = 'var(--ink-deep)';
              }

              return (
                <span 
                  key={player}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 10px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: bg,
                    border: border,
                    borderRadius: '9999px',
                    color: color,
                    fontWeight: isActive ? 500 : 400
                  }}
                >
                  {player}
                  {isActive && <span style={{ fontSize: '8px', color: '#0d9488', marginLeft: '4px', fontWeight: 600 }}>☉</span>}
                </span>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
