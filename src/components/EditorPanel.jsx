import React, { useState } from 'react';
import { Wand2, Send, Loader2 } from 'lucide-react';
import { useCreative } from '../context/CreativeContext';

export default function EditorPanel() {
  const [localPrompt, setLocalPrompt] = useState('Carousel for parents about why kids forget what they learn — explain the forgetting curve — end with how spaced repetition fixes it');
  const { creative, generateCreative, isGenerating } = useCreative();

  const handleGenerate = () => {
    if (!localPrompt.trim() || isGenerating) return;
    generateCreative(localPrompt);
  };

  return (
    <div className="panel" style={{ width: '340px' }}>
      <div className="panel-header">
        Studio Prompt
      </div>
      <div className="panel-content flex flex-col gap-4">
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5' }}>
          Describe what you want to create. Our AI will automatically structure it for social media.
        </p>
        
        <div className="flex flex-col gap-2 relative">
          <textarea 
            className="input-field" 
            style={{ height: '200px', resize: 'none', lineHeight: '1.5' }}
            placeholder="E.g. Create a sequence explaining how 5th graders learn fractions..."
            value={localPrompt}
            onChange={(e) => setLocalPrompt(e.target.value)}
          />
          <button 
            className="btn-primary absolute" 
            style={{ 
              bottom: '12px', right: '12px', padding: '8px 16px', borderRadius: '8px',
              animation: (!creative && localPrompt) ? 'pulse 2s infinite' : 'none'
            }}
            onClick={handleGenerate}
            disabled={isGenerating || !localPrompt.trim()}
          >
            {isGenerating ? <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : <Wand2 size={18} />}
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </div>

        <div style={{ marginTop: '24px' }}>
          <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '14px' }}>Examples</h4>
          <div className="flex flex-col gap-2">
            <button className="btn-secondary" style={{ justifyContent: 'flex-start', textAlign: 'left', fontSize: '13px' }} onClick={() => setLocalPrompt("1:1 Post explaining the abstract math concept of infinity to 5th graders")}>
              "Post explaining infinity to 5th graders"
            </button>
            <button className="btn-secondary" style={{ justifyContent: 'flex-start', textAlign: 'left', fontSize: '13px' }} onClick={() => setLocalPrompt("Story sequence showcasing confidence building in our latest math curriculum")}>
              "Story sequence on building confidence"
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes pulse { 
          0% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.4); } 
          70% { box-shadow: 0 0 0 8px rgba(244, 63, 94, 0); } 
          100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); } 
        }
      `}</style>
    </div>
  );
}
