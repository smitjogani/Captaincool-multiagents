import React from 'react';

interface TerminalLogProps {
  logs: string[];
}

export default function TerminalLog({ logs }: TerminalLogProps) {
  return (
    <div className="card" style={{ backgroundColor: 'var(--surface-soft)' }}>
      <h4 className="caption-uppercase" style={{ color: 'var(--ink-deep)', marginBottom: 'var(--spacing-md)', fontWeight: 600 }}>Agent Orchestration Log</h4>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--slate)', height: '150px', overflowY: 'auto' }}>
        {logs.length === 0 ? (
          <div>[AWAITING_MATCH_STATE]</div>
        ) : (
          logs.map((log, index) => (
            <div key={index} style={{ marginBottom: 'var(--spacing-xs)', lineHeight: 1.4 }}>{'> '} {log}</div>
          ))
        )}
      </div>
    </div>
  );
}
