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
    <div className="card" style={{ border: '1px solid var(--hairline-strong)', padding: 'var(--spacing-lg)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)', borderBottom: '1px solid var(--hairline)', paddingBottom: 'var(--spacing-xs)' }}>
        <h4 className="caption-uppercase" style={{ color: 'var(--primary)', margin: 0 }}>Live Match Center</h4>
        <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--muted-soft)' }}>ESPNCricinfo / Cricbuzz Sync</div>
      </div>

      {/* Main Scorecard */}
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
        <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 'var(--spacing-xs)', textTransform: 'uppercase' }}>
          {match.venue || 'International Arena'}
        </div>
        <h2 className="display-md" style={{ fontSize: '28px', margin: '0 0 var(--spacing-xs) 0', letterSpacing: '2px' }}>
          {match.teams}
        </h2>
        <div style={{ fontSize: '20px', fontFamily: 'var(--font-mono)', color: 'var(--on-dark)', marginBottom: 'var(--spacing-xs)' }}>
          {match.liveScore}
        </div>
        <div style={{ fontSize: '13px', fontFamily: 'var(--font-text)', color: 'var(--muted)', fontStyle: 'italic', marginBottom: 'var(--spacing-md)' }}>
          {match.status}
        </div>
      </div>

      {/* Live Bowler & Over Details */}
      <div className="grid grid-2" style={{ gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)', backgroundColor: '#070707', border: '1px solid var(--hairline-strong)', padding: '16px' }}>
        <div>
          <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--primary)', marginBottom: '6px', textTransform: 'uppercase' }}>Over & Run-Rate Progress</div>
          <div style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--on-dark)' }}>
            {match.overDetails || 'Calculating over-by-over analysis...'}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--primary)', marginBottom: '6px', textTransform: 'uppercase' }}>Bowler Spell / Figures</div>
          <div style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--on-dark)' }}>
            {match.bowlerDetails || 'Fetching bowler spells...'}
          </div>
        </div>
      </div>

      {/* Team Roster & Selections */}
      <div className="grid grid-2" style={{ gap: 'var(--spacing-lg)' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--hairline)', paddingBottom: 'var(--spacing-xs)', marginBottom: 'var(--spacing-sm)' }}>
            <span className="caption-uppercase" style={{ fontSize: '11px', color: 'var(--on-dark)' }}>Batting Squad</span>
            <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>ACTIVE PLAYERS HIGHLIGHTED</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {match.battingSquad.map((player: string) => {
              const isStrike = player === onStrike;
              const isNonStrike = player === nonStrike;
              const isActive = isStrike || isNonStrike;
              return (
                <div 
                  key={player} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '8px 12px', 
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: isActive ? '#141414' : 'transparent',
                    border: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                    color: isActive ? 'var(--on-dark)' : 'var(--muted-soft)'
                  }}
                >
                  <span>{player}</span>
                  {isStrike && <span style={{ fontSize: '10px', color: 'var(--primary)' }}>★ STRIKE</span>}
                  {isNonStrike && <span style={{ fontSize: '10px', color: 'var(--muted)' }}>☆ NON-STRIKE</span>}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--hairline)', paddingBottom: 'var(--spacing-xs)', marginBottom: 'var(--spacing-sm)' }}>
            <span className="caption-uppercase" style={{ fontSize: '11px', color: 'var(--on-dark)' }}>Bowling Squad</span>
            <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>ACTIVE BOWLER HIGHLIGHTED</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {match.bowlingSquad.map((player: string) => {
              const isActive = player === bowler;
              return (
                <div 
                  key={player} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '8px 12px', 
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: isActive ? '#141414' : 'transparent',
                    border: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                    color: isActive ? 'var(--on-dark)' : 'var(--muted-soft)'
                  }}
                >
                  <span>{player}</span>
                  {isActive && <span style={{ fontSize: '10px', color: 'var(--primary)' }}>☉ BOWLING</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
