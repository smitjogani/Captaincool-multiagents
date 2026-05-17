'use client';

import React, { useState, useRef } from 'react';
import { MultimodalPayload } from '@/lib/types';

interface OmniInputProps {
  onSubmit: (payload: MultimodalPayload) => void;
  isLoading: boolean;
}

export default function OmniInput({ onSubmit, isLoading }: OmniInputProps) {
  const [textInput, setTextInput] = useState('');
  const [urlContext, setUrlContext] = useState('');
  const [imageBase64, setImageBase64] = useState<string>('');
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    onSubmit({ textInput, urlContext, imageBase64 });
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ position: 'relative' }}>
      <h3 className="display-sm mb-md">OMNI INPUT</h3>
      
      <div style={{ position: 'relative', marginBottom: 'var(--spacing-md)' }}>
        <label className="caption-uppercase" style={{ display: 'block', marginBottom: 'var(--spacing-xs)' }}>Match State / Context</label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input 
            type="text" 
            value={textInput} 
            onChange={e => setTextInput(e.target.value)} 
            placeholder="Type state or use dictation..."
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
        <label className="caption-uppercase" style={{ display: 'block', marginBottom: 'var(--spacing-xs)' }}>Live URL (Cricbuzz/ESPN)</label>
        <input 
          type="text" 
          value={urlContext} 
          onChange={e => setUrlContext(e.target.value)} 
          placeholder="https://"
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
