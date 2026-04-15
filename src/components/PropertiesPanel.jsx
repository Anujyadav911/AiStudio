import React from 'react';
import { useCreative } from '../context/CreativeContext';
import { Download, Type, Palette, AlignLeft, Sparkles, Zap } from 'lucide-react';

export default function PropertiesPanel() {
  const { creative, activeSlideId, updateElement, updateTheme, setIsExportOpen, optimizeHook, autoTheme, isGenerating } = useCreative();

  if (!creative) {
    return (
      <div className="panel" style={{ width: '320px', zIndex: 10 }}>
        <div className="panel-header justify-between">
          <span>Properties</span>
        </div>
        <div className="panel-content flex flex-col items-center justify-center text-center opacity-50" style={{ marginTop: '100px' }}>
          <Palette size={48} color="var(--text-tertiary)" style={{ marginBottom: '16px' }} />
          <h4 style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>Locked Tools</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Generate your first sequence to unlock brand colors, AI editing, and export tools.</p>
        </div>
      </div>
    );
  }

  const activeSlide = creative?.slides.find(s => s.id === activeSlideId);

  const colors = ['#f43f5e', '#fcd34d', '#ffffff', '#0f172a', '#3b82f6'];

  const handleTextChange = (elementId, value) => {
    updateElement(activeSlideId, elementId, value);
  };

  return (
    <div className="panel" style={{ width: '320px', zIndex: 10 }}>
      {/* Properties Header */}
      <div className="panel-header justify-between">
        <span>Properties</span>
        <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={() => setIsExportOpen(true)}>
          <Download size={16} /> Export
        </button>
      </div>

      <div className="panel-content flex flex-col gap-6">

        {/* AI Co-Pilot Section */}
        <div style={{ background: 'linear-gradient(135deg, rgba(244, 63, 94, 0.05), rgba(139, 92, 246, 0.05))', borderRadius: 'var(--radius-sm)', padding: '16px', border: '1px solid rgba(244, 63, 94, 0.1)' }}>
           <div className="flex items-center gap-2 mb-3" style={{ color: 'var(--brand-red)' }}>
            <Sparkles size={16} />
            <h3 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>AI Co-Pilot</h3>
          </div>
          <div className="flex flex-col gap-2">
            <button 
              className="btn-secondary" 
              style={{ justifyContent: 'flex-start', background: 'white', borderColor: 'var(--border-color)' }}
              onClick={optimizeHook}
              disabled={isGenerating}
            >
              <Zap size={14} color="#f59e0b" /> Optimize Hook For CTR
            </button>
            <button 
              className="btn-secondary" 
              style={{ justifyContent: 'flex-start', background: 'white', borderColor: 'var(--border-color)' }}
              onClick={autoTheme}
              disabled={isGenerating}
            >
              <Palette size={14} color="#8b5cf6" /> Smart Theme Match
            </button>
          </div>
        </div>
        
        {/* Brand Theme Editor */}
        <div>
          <div className="flex items-center gap-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
            <Palette size={16} />
            <h3 style={{ fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Brand Theme</h3>
          </div>
          
          <div className="flex flex-col gap-3">
            <div>
              <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '4px', display: 'block' }}>Primary Color</label>
              <div className="flex gap-2">
                {colors.map(c => (
                  <div 
                    key={c}
                    onClick={() => updateTheme({ primary: c })}
                    style={{ 
                      width: '32px', height: '32px', borderRadius: '50%', background: c, cursor: 'pointer',
                      border: creative.theme.primary === c ? '2px solid white' : '2px solid transparent',
                      boxShadow: creative.theme.primary === c ? '0 0 0 1px var(--text-tertiary)' : 'none'
                    }} 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: '1px', background: 'var(--border-color)', margin: '8px 0' }} />

        {/* Slide Elements Editor */}
        <div>
          <div className="flex items-center gap-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
            <AlignLeft size={16} />
            <h3 style={{ fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Slide Contents</h3>
          </div>
          
          <div className="flex flex-col gap-4">
            {activeSlide?.elements.map((el, i) => (
              <div key={el.id} className="flex flex-col gap-2">
                <label style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                  <Type size={12} style={{ display: 'inline', marginRight: '4px' }}/> 
                  Text Block {i + 1}
                </label>
                <textarea 
                  className="input-field" 
                  value={el.content}
                  onChange={(e) => handleTextChange(el.id, e.target.value)}
                  style={{ minHeight: '80px', resize: 'vertical' }}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
