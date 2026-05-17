'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MultimodalPayload } from '@/lib/types';

interface OmniInputProps {
  onSubmit: (payload: MultimodalPayload) => void;
  onMatchSelect: (match: any, onStrike: string, nonStrike: string, bowler: string) => void;
  isLoading: boolean;
}

export default function OmniInput({ onSubmit, onMatchSelect, isLoading }: OmniInputProps) {
  const [textInput, setTextInput] = useState('');
  const [urlContext, setUrlContext] = useState('');
  const [imageBase64, setImageBase64] = useState<string>('');
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Live match state
  const [liveMatches, setLiveMatches] = useState<any[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<any | null>(null);
  const [isFetchingMatches, setIsFetchingMatches] = useState(false);
  const [onStrike, setOnStrike] = useState('');
  const [nonStrike, setNonStrike] = useState('');
  const [bowler, setBowler] = useState('');

  const fetchLiveMatches = async () => {
    setIsFetchingMatches(true);
    try {
      const res = await fetch('/api/live-matches');
      const data = await res.json();
      if (data && data.matches) {
        setLiveMatches(data.matches);
        if (data.matches.length > 0) {
          handleSelectMatch(data.matches[0]);
        }
      }
    } catch (e) {
      console.error('Error fetching live matches', e);
    } finally {
      setIsFetchingMatches(false);
    }
  };

  // Auto-fetch live matches every 5 minutes (300,000ms)
  useEffect(() => {
    fetchLiveMatches();

    const intervalId = setInterval(() => {
      fetchLiveMatches();
    }, 300000);

    return () => clearInterval(intervalId);
  }, []);

  const handleSelectMatch = (match: any) => {
    setSelectedMatch(match);
    const initialOnStrike = match.battingSquad && match.battingSquad[0] ? match.battingSquad[0] : '';
    const initialNonStrike = match.battingSquad && match.battingSquad[1] ? match.battingSquad[1] : '';
    const initialBowler = match.bowlingSquad && match.bowlingSquad[0] ? match.bowlingSquad[0] : '';
    setOnStrike(initialOnStrike);
    setNonStrike(initialNonStrike);
    setBowler(initialBowler);
    onMatchSelect(match, initialOnStrike, initialNonStrike, initialBowler);
  };

  const handleOnStrikeChange = (val: string) => {
    setOnStrike(val);
    if (selectedMatch) {
      onMatchSelect(selectedMatch, val, nonStrike, bowler);
    }
  };

  const handleNonStrikeChange = (val: string) => {
    setNonStrike(val);
    if (selectedMatch) {
      onMatchSelect(selectedMatch, onStrike, val, bowler);
    }
  };

  const handleBowlerChange = (val: string) => {
    setBowler(val);
    if (selectedMatch) {
      onMatchSelect(selectedMatch, onStrike, nonStrike, val);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImageBase64(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImageBase64('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const toggleVoiceDictation = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      setIsListening(true);
      recognition.start();

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setTextInput(prev => (prev ? prev + ' ' + transcript : transcript));
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let compiledTextInput = textInput;
    if (selectedMatch) {
      compiledTextInput = 'Live Match Context: ' + selectedMatch.teams +
        ' | Score: ' + selectedMatch.liveScore +
        ' | Status: ' + selectedMatch.status +
        ' | Venue: ' + (selectedMatch.venue || 'N/A') +
        ' | Over Details: ' + (selectedMatch.overDetails || 'N/A') +
        ' | Bowler Details: ' + (selectedMatch.bowlerDetails || 'N/A') +
        ' | Batsman On Strike: ' + onStrike +
        ' | Non-Strike Batsman: ' + nonStrike +
        ' | Active Bowler: ' + bowler +
        (textInput ? ' | Strategic override: ' + textInput : '');
    }

    onSubmit({ textInput: compiledTextInput, urlContext, imageBase64 });
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h3 className="display-sm" style={{ margin: 0 }}>OMNI INPUT</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '9px', color: 'var(--stone)', fontFamily: 'var(--font-mono)' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: '#22c55e', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px #22c55e' }} />
            <span>AUTO-SYNC ACTIVE (5M)</span>
          </div>
        </div>
        <button
          type="button"
          onClick={fetchLiveMatches}
          disabled={isFetchingMatches}
          style={{ height: '36px', padding: '0 16px', fontSize: '11px' }}
        >
          {isFetchingMatches ? 'FETCHING LIVE...' : 'FETCH LIVE MATCHES'}
        </button>
      </div>

      {liveMatches.length > 0 && (
        <div style={{ position: 'relative', marginBottom: 'var(--spacing-md)' }}>
          <label className="caption-uppercase" style={{ display: 'block', marginBottom: 'var(--spacing-xs)' }}>Select Live Match</label>
          <select
            onChange={(e) => {
              const match = liveMatches.find(m => m.id === e.target.value);
              if (match) handleSelectMatch(match);
            }}
            value={selectedMatch ? selectedMatch.id : ''}
          >
            {liveMatches.map((m: any) => (
              <option key={m.id} value={m.id}>
                {m.teams} ({m.liveScore})
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedMatch && (
        <div style={{ border: '1px solid var(--hairline-strong)', padding: '16px', marginBottom: 'var(--spacing-md)', backgroundColor: '#050505' }}>
          <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--primary)', marginBottom: '8px' }}>Match Variables Setup</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="grid grid-2">
              <div>
                <label className="caption-uppercase" style={{ display: 'block', marginBottom: '4px', fontSize: '10px' }}>Batsman On Strike</label>
                <select value={onStrike} onChange={e => handleOnStrikeChange(e.target.value)}>
                  {selectedMatch.battingSquad.map((player: string) => (
                    <option key={player} value={player}>{player}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="caption-uppercase" style={{ display: 'block', marginBottom: '4px', fontSize: '10px' }}>Non-Strike Batsman</label>
                <select value={nonStrike} onChange={e => handleNonStrikeChange(e.target.value)}>
                  {selectedMatch.battingSquad.map((player: string) => (
                    <option key={player} value={player}>{player}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="caption-uppercase" style={{ display: 'block', marginBottom: '4px', fontSize: '10px' }}>Active Bowler</label>
              <select value={bowler} onChange={e => handleBowlerChange(e.target.value)}>
                {selectedMatch.bowlingSquad.map((player: string) => (
                  <option key={player} value={player}>{player}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div style={{ position: 'relative', marginBottom: 'var(--spacing-md)' }}>
        <label className="caption-uppercase" style={{ display: 'block', marginBottom: 'var(--spacing-xs)' }}>Tactical Overrides / State Context</label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            type="text"
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            placeholder={selectedMatch ? "Add custom parameters (e.g. dew present, short boundary)..." : "Type state or use dictation..."}
            style={{ paddingRight: '40px' }}
          />
          <button
            type="button"
            onClick={toggleVoiceDictation}
            style={{
              position: 'absolute',
              top: '1px',
              right: '1px',
              border: 'none',
              padding: '0 12px',
              height: '42px',
              backgroundColor: 'transparent',
              color: isListening ? '#d4a017' : 'var(--primary)',
              minWidth: 'auto',
              borderRadius: 0
            }}
          >
            {isListening ? '🎙️...' : '🎙️'}
          </button>
        </div>
      </div>

      <div style={{ position: 'relative', marginBottom: 'var(--spacing-md)' }}>
        <label className="caption-uppercase" style={{ display: 'block', marginBottom: 'var(--spacing-xs)' }}>Live Match URL (Overrides Grounding)</label>
        <input
          type="text"
          value={urlContext}
          onChange={e => setUrlContext(e.target.value)}
          placeholder="https://www.espncricinfo.com/..."
        />
      </div>

      <div style={{ position: 'relative', marginBottom: 'var(--spacing-lg)' }}>
        <label className="caption-uppercase" style={{ display: 'block', marginBottom: 'var(--spacing-xs)' }}>Vision Context (Scorecard/Pitch)</label>

        {imageBase64 ? (
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img src={imageBase64} alt="Uploaded" style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'cover' }} />
            <button
              type="button"
              onClick={clearImage}
              style={{ position: 'absolute', top: 0, right: 0, padding: '2px 6px', fontSize: '10px', minWidth: 'auto', height: 'auto', backgroundColor: 'var(--canvas)' }}
            >
              X
            </button>
          </div>
        ) : (
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            ref={fileInputRef}
            style={{ border: 'none', padding: '10px 0', height: 'auto', color: 'var(--muted)' }}
          />
        )}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'ANALYZING...' : 'INITIATE ENGINE'}
        </button>
      </div>
    </form>
  );
}
