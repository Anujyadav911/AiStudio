import React, { useState } from 'react';
import { useCreative } from '../context/CreativeContext';
import { ChevronLeft, ChevronRight, LayoutTemplate, Square, Smartphone, Brain, TrendingDown, Repeat, Loader2, Sparkles, Copy, Trash2, Wand2 } from 'lucide-react';

export default function Canvas() {
  const { creative, activeSlideId, setActiveSlideId, updateFormat, isGenerating, regeneratingSlideId, duplicateSlide, deleteSlide, regenerateSlide, updateElement } = useCreative();
  const [zoom, setZoom] = useState(1);

  if (!creative) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-app)', position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
         {isGenerating ? (
            <div className="flex flex-col items-center justify-center animate-fade-in">
              <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Loader2 size={60} color="var(--brand-red)" style={{ animation: 'spin 1.5s linear infinite', position: 'absolute' }} />
                <Sparkles size={28} color="var(--brand-accent)" style={{ position: 'absolute' }} />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', fontFamily: 'Outfit', color: 'var(--text-primary)' }}>Wiring up your ideas...</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Crafting compelling hooks and selecting visual assets.</p>
              <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
         ) : (
            <div className="flex flex-col items-center justify-center animate-fade-in text-center" style={{ maxWidth: '400px' }}>
              <div style={{ width: '80px', height: '80px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-soft)', marginBottom: '24px' }}>
                 <LayoutTemplate size={32} color="var(--text-tertiary)" />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', fontFamily: 'Outfit', color: 'var(--text-primary)' }}>Your Studio Canvas is Empty</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '12px', lineHeight: '1.5' }}>Type an idea or prompt into the left panel and hit <strong>Generate</strong> to instantly create a beautiful, high-converting social media sequence.</p>
              
              <div style={{ marginTop: '32px', display: 'flex', gap: '8px', color: 'var(--text-tertiary)', fontSize: '12px', alignItems: 'center' }}>
                 <div style={{ width: '32px', borderTop: '1px solid var(--border-color)' }} />
                 Step 1 of 3: Generate
                 <div style={{ width: '32px', borderTop: '1px solid var(--border-color)' }} />
              </div>
            </div>
         )}
      </div>
    );
  }

  const activeIndex = creative.slides.findIndex(s => s.id === activeSlideId);
  const activeSlide = creative.slides[activeIndex];

  // Aspect ratio calculations
  const aspectRatios = {
    '1:1': { width: 400, height: 400 },
    '9:16': { width: 300, height: 533 },
    '4:5': { width: 400, height: 500 }
  };
  
  const currentDimensions = aspectRatios[creative.format] || aspectRatios['1:1'];

  const goPrev = () => {
    if (activeIndex > 0) setActiveSlideId(creative.slides[activeIndex - 1].id);
  };

  const goNext = () => {
    if (activeIndex < creative.slides.length - 1) setActiveSlideId(creative.slides[activeIndex + 1].id);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-app)', position: 'relative' }}>
      {/* Top Toolbar */}
      <div style={{ height: '64px', display: 'flex', alignItems: 'center', padding: '0 24px', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)' }}>
        <div className="flex gap-2">
          <button 
            className={`btn-secondary ${creative.format === '1:1' ? 'active' : ''}`}
            onClick={() => updateFormat('1:1')}
            style={creative.format === '1:1' ? { background: 'var(--border-color)' } : {}}
          >
            <Square size={16} /> Post (1:1)
          </button>
          <button 
            className={`btn-secondary ${creative.format === '9:16' ? 'active' : ''}`}
            onClick={() => updateFormat('9:16')}
            style={creative.format === '9:16' ? { background: 'var(--border-color)' } : {}}
          >
            <Smartphone size={16} /> Story (9:16)
          </button>
          <button className="btn-secondary">
            <LayoutTemplate size={16} /> Carousel
          </button>
        </div>
        
        <div className="flex gap-2 items-center text-[14px]">
          <span style={{ color: 'var(--text-secondary)' }}>Zoom</span>
          <input type="range" min="0.5" max="1.5" step="0.1" value={zoom} onChange={(e) => setZoom(parseFloat(e.target.value))} />
        </div>
      </div>

      {/* Main Canvas Area */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '40px', background: 'radial-gradient(circle at center, #f1f5f9 0%, var(--bg-app) 100%)' }}>
        
        <button onClick={goPrev} disabled={activeIndex === 0} style={{ position: 'absolute', left: '24px', opacity: activeIndex === 0 ? 0.3 : 1, transition: 'var(--transition-fast)', zIndex: 10 }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <ChevronLeft size={24} />
          </div>
        </button>

        <div style={{ transform: `scale(${zoom})`, display: 'flex', flexDirection: 'column', transition: 'transform 0.3s' }}>
          
          {/* Instagram Header Mock */}
          <div style={{ background: 'white', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTopLeftRadius: 'var(--radius-sm)', borderTopRightRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', borderBottom: 'none', width: `${currentDimensions.width}px`, transition: 'width 0.3s' }}>
            <div className="flex items-center gap-3">
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(45deg, #fcd34d, #f43f5e)' }} />
              <div className="flex flex-col">
                <span style={{ fontSize: '13px', fontWeight: '600' }}>cuemath</span>
                <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>Sponsored</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '4px' }}>
               <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-tertiary)' }}/>
               <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-tertiary)' }}/>
               <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-tertiary)' }}/>
            </div>
          </div>

          {/* Actual Canvas Content */}
          <div className="animate-fade-in relative" style={{
            width: `${currentDimensions.width}px`,
            height: `${currentDimensions.height}px`,
            background: 'white',
            borderLeft: '1px solid var(--border-color)',
            borderRight: '1px solid var(--border-color)',
            transition: 'width 0.3s, height 0.3s',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Loading Overlay */}
            {isGenerating && (
              <div style={{
                position: 'absolute', inset: 0, background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(4px)', zIndex: 100, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', animation: 'fadeIn 0.3s'
              }}>
                <div style={{ position: 'relative', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Loader2 size={40} color="var(--brand-red)" style={{ animation: 'spin 1.5s linear infinite', position: 'absolute' }} />
                  <Sparkles size={20} color="var(--brand-accent)" style={{ position: 'absolute' }} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', fontFamily: 'Outfit', color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Generating your carousel...
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Structuring content & applying brand guidelines
                </p>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
              </div>
            )}

            <div key={`${creative.id}-${activeSlideId}`} className="animate-premium-slide" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'linear-gradient(45deg, var(--brand-red) 25%, transparent 25%, transparent 75%, var(--brand-accent) 75%, var(--brand-accent)), linear-gradient(45deg, var(--brand-red) 25%, transparent 25%, transparent 75%, var(--brand-accent) 75%, var(--brand-accent))', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }} />
              
              <div style={{ position: 'absolute', inset: 0, background: creative.theme.background, zIndex: 1, transition: 'background-color 0.4s ease' }} />

              <div style={{ zIndex: 2, position: 'relative', width: '100%', height: '100%' }}>
                {activeSlide?.elements.map(el => {
                  const zIndex = el.style.zIndex || 2;
                  if (el.type === 'shape') {
                     const isDecorative = el.style.borderRadius === '50%';
                     return (
                       <div key={el.id} className={isDecorative ? "animate-float-shape" : ""} style={{
                         position: 'absolute',
                         top: el.style.top, left: el.style.left,
                         width: el.style.width, height: el.style.height,
                         background: el.style.background,
                         borderRadius: el.style.borderRadius,
                         transform: el.style.transform,
                         opacity: el.style.opacity || 1,
                         filter: el.style.filter || 'none',
                         zIndex: zIndex,
                         pointerEvents: 'none'
                       }} />
                     );
                  }
                  
                  if (el.type === 'icon') {
                     let IconElement = null;
                     if (el.name === 'Brain') IconElement = Brain;
                     if (el.name === 'TrendingDown') IconElement = TrendingDown;
                     if (el.name === 'Repeat') IconElement = Repeat;
                     
                     return IconElement ? (
                       <div key={el.id} className={el.style.transform?.includes('-50%') ? "animate-float-icon" : "animate-float-shape"} style={{ position: 'absolute', top: el.style.y, left: el.style.x, zIndex: zIndex, color: el.style.color, opacity: el.style.opacity || 1, transition: 'color 0.3s' }}>
                         <IconElement size={el.style.size} strokeWidth={2.5} />
                       </div>
                     ) : null;
                  }

                  if (el.type === 'text') {
                    const mergedStyle = { ...el.style };
                    delete mergedStyle.y; delete mergedStyle.x; delete mergedStyle.width;
                    return (
                      <div 
                        key={el.id} 
                        className="editable-text-element"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => updateElement(activeSlideId, el.id, e.currentTarget.innerText)}
                        style={{
                          position: 'absolute',
                          top: el.style.y,
                          left: el.style.x,
                          width: el.style.width,
                          color: el.style.color,
                          fontSize: el.style.fontSize,
                          fontWeight: el.style.fontWeight,
                          fontFamily: el.style.fontFamily || creative.theme.font,
                          opacity: el.style.opacity || 1,
                          letterSpacing: el.style.letterSpacing || '-0.02em',
                          textTransform: el.style.textTransform || 'none',
                          lineHeight: el.style.lineHeight || '1.2',
                          textAlign: el.style.textAlign || 'left',
                          transform: el.style.transform || 'none',
                          whiteSpace: 'pre-wrap',
                          textShadow: '0 2px 4px rgba(0,0,0,0.02)',
                          zIndex: zIndex
                        }}>
                        {el.content}
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
              
              {/* Brand Overlay logo Mock */}
              <div style={{ position: 'absolute', bottom: '24px', left: '0', width: '100%', display: 'flex', justifyContent: 'center', zIndex: 3 }}>
                 <div style={{ width: '40px', height: '12px', background: creative.theme.primary, borderRadius: '6px', opacity: 0.9, transition: 'background-color 0.3s' }} />
              </div>
            </div>
          </div>

          {/* Instagram Footer Mock */}
          <div style={{ background: 'white', padding: '12px 16px', borderBottomLeftRadius: 'var(--radius-sm)', borderBottomRightRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', borderTop: 'none', width: `${currentDimensions.width}px`, transition: 'width 0.3s', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
             <div className="flex justify-between items-center mb-2">
                <div className="flex gap-4">
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--text-tertiary)' }} />
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--text-tertiary)' }} />
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--text-tertiary)' }} />
                </div>
                <div style={{ width: '24px', height: '24px', borderRadius: '2px', border: '2px solid var(--text-tertiary)' }} />
             </div>
             <span style={{ fontSize: '13px', fontWeight: '600' }}>1,204 likes</span>
          </div>

        </div>

        <button onClick={goNext} disabled={activeIndex === creative.slides.length - 1} style={{ position: 'absolute', right: '24px', opacity: activeIndex === creative.slides.length - 1 ? 0.3 : 1, transition: 'var(--transition-fast)', zIndex: 10 }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-soft)' }}>
            <ChevronRight size={24} />
          </div>
        </button>

      </div>

      {/* StoryTelling Timeline */}
      <div style={{ height: '110px', background: '#f8fafc', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', padding: '0 24px', gap: '16px', overflowX: 'auto', boxShadow: 'inset 0 4px 6px -4px rgba(0,0,0,0.05)' }}>
        {creative.slides.map((slide, idx) => (
          <div 
            key={slide.id}
            onClick={() => setActiveSlideId(slide.id)}
            className={`timeline-card ${activeSlideId === slide.id ? 'active' : ''}`}
          >
            <div className="timeline-actions">
              <button 
                title="Regenerate Slide"
                className="action-btn"
                onClick={(e) => { e.stopPropagation(); regenerateSlide(slide.id); }}
              >
                {regeneratingSlideId === slide.id ? <Loader2 size={14} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : <Wand2 size={14} />}
              </button>
              <button 
                title="Duplicate Slide"
                className="action-btn"
                onClick={(e) => { e.stopPropagation(); duplicateSlide(slide.id); }}
              >
                <Copy size={14} />
              </button>
              <button 
                title="Delete Slide"
                className="action-btn danger"
                onClick={(e) => { e.stopPropagation(); deleteSlide(slide.id); }}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-tertiary)', fontWeight: '700', letterSpacing: '1px', marginBottom: '4px' }}>
              Slide {idx + 1}
            </span>
            <span style={{ fontSize: '13px', fontWeight: '600', color: activeSlideId === slide.id ? 'var(--brand-red)' : 'var(--text-secondary)' }}>
              {slide.type}
            </span>
            {activeSlideId === slide.id && (
              <div style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--brand-red)', width: '22px', height: '22px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 2px 4px rgba(244, 63, 94, 0.4)' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: 'white' }}>{idx + 1}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
