import React, { useState } from 'react';
import { useCreative } from '../context/CreativeContext';
import { X, Download, Loader2, Brain, TrendingDown, Repeat } from 'lucide-react';
import html2canvas from 'html2canvas';

export default function ExportModal() {
  const { creative, isExportOpen, setIsExportOpen } = useCreative();
  const [isExporting, setIsExporting] = useState(false);

  if (!isExportOpen) return null;

  const aspectRatios = {
    '1:1': { width: 400, height: 400 },
    '9:16': { width: 300, height: 533 },
    '4:5': { width: 400, height: 500 }
  };
  
  const currentDimensions = aspectRatios[creative.format] || aspectRatios['1:1'];

  // Scale calculations for 1080px wide high res output
  const outputWidth = 1080;
  const renderScale = outputWidth / currentDimensions.width;

  const downloadImage = async (slideId, index) => {
    setIsExporting(true);
    const element = document.getElementById(`export-capture-node-${slideId}`);
    if (element) {
      try {
        const canvas = await html2canvas(element, { 
          scale: renderScale, 
          useCORS: true,
          backgroundColor: null
        });
        const url = canvas.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.download = `cuemath_creative_${creative.format}_slide_${index + 1}.png`;
        link.href = url;
        link.click();
      } catch (e) {
        console.error("Export failure:", e);
      }
    }
    setIsExporting(false);
  };

  const downloadAll = async () => {
    setIsExporting(true);
    for (let i = 0; i < creative.slides.length; i++) {
        const slide = creative.slides[i];
        const element = document.getElementById(`export-capture-node-${slide.id}`);
        if (element) {
          const canvas = await html2canvas(element, { scale: renderScale, useCORS: true, backgroundColor: null });
          const url = canvas.toDataURL('image/png', 1.0);
          const link = document.createElement('a');
          link.download = `cuemath_slide_${i + 1}.png`;
          link.href = url;
          link.click();
          // Small delay between downloads to prevent browser freezing
          await new Promise(r => setTimeout(r, 500));
        }
    }
    setIsExporting(false);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)', animation: 'fadeIn 0.2s'
    }}>
      <div style={{
        background: 'white', borderRadius: 'var(--radius-lg)', width: '90%', maxWidth: '1000px',
        maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}>
        {/* Header */}
        <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--sidebar-text)', fontFamily: 'Outfit' }}>Export Creative</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Previewing {creative.slides.length} slides at 1080px high-resolution format.</p>
          </div>
          <button onClick={() => setIsExportOpen(false)} style={{ padding: '8px', color: 'var(--text-tertiary)', transition: 'all var(--transition-fast)', borderRadius: '50%' }} className="hover:bg-gray-100 hover:text-gray-800">
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Preview Area */}
        <div style={{ padding: '32px', flex: 1, overflowY: 'auto', background: '#f8fafc', display: 'flex', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {creative.slides.map((slide, index) => (
             <div key={slide.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontWeight: '600', color: 'var(--text-secondary)', fontSize: '13px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Slide {index + 1}</div>
                
                {/* The Isolated Capturable Node */}
                <div 
                  id={`export-capture-node-${slide.id}`}
                  style={{
                    width: `${currentDimensions.width}px`,
                    height: `${currentDimensions.height}px`,
                    background: creative.theme.background,
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-md)',
                    borderRadius: '0px' // Hard edges for actual image
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'linear-gradient(45deg, var(--brand-red) 25%, transparent 25%, transparent 75%, var(--brand-accent) 75%, var(--brand-accent)), linear-gradient(45deg, var(--brand-red) 25%, transparent 25%, transparent 75%, var(--brand-accent) 75%, var(--brand-accent))', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }} />
                  
                  <div style={{ zIndex: 2, position: 'relative', width: '100%', height: '100%' }}>
                    {slide.elements.map(el => {
                      const zIndex = el.style.zIndex || 2;
                      if (el.type === 'shape') {
                        return (
                          <div key={el.id} style={{
                            position: 'absolute', top: el.style.top, left: el.style.left,
                            width: el.style.width, height: el.style.height,
                            background: el.style.background, borderRadius: el.style.borderRadius,
                            transform: el.style.transform, opacity: el.style.opacity || 1, zIndex: zIndex
                          }} />
                        );
                      }
                      if (el.type === 'icon') {
                        let IconElement = null;
                        if (el.name === 'Brain') IconElement = Brain;
                        if (el.name === 'TrendingDown') IconElement = TrendingDown;
                        if (el.name === 'Repeat') IconElement = Repeat;
                        return IconElement ? (
                          <div key={el.id} style={{ position: 'absolute', top: el.style.y, left: el.style.x, zIndex: zIndex, color: el.style.color, opacity: el.style.opacity || 1 }}>
                            <IconElement size={el.style.size} strokeWidth={2.5} />
                          </div>
                        ) : null;
                      }
                      if (el.type === 'text') {
                        return (
                          <div key={el.id} style={{
                            position: 'absolute', top: el.style.y, left: el.style.x, width: el.style.width,
                            color: el.style.color, fontSize: el.style.fontSize, fontWeight: el.style.fontWeight,
                            fontFamily: el.style.fontFamily || creative.theme.font, opacity: el.style.opacity || 1,
                            letterSpacing: el.style.letterSpacing || '-0.02em', textTransform: el.style.textTransform || 'none',
                            lineHeight: el.style.lineHeight || '1.2', zIndex: zIndex
                          }}>
                            {el.content}
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                  <div style={{ position: 'absolute', bottom: '24px', left: '0', width: '100%', display: 'flex', justifyContent: 'center', zIndex: 3 }}>
                    <div style={{ width: '40px', height: '12px', background: creative.theme.primary, borderRadius: '6px', opacity: 0.9 }} />
                  </div>
                </div>

                <button 
                  onClick={() => downloadImage(slide.id, index)}
                  className="btn-secondary flex items-center justify-center gap-2"
                  style={{ width: '100%', padding: '10px 0' }}
                  disabled={isExporting}
                >
                  <Download size={16} /> Image {index + 1}
                </button>
             </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div style={{ padding: '24px 32px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', gap: '12px', background: 'white' }}>
          <button onClick={() => setIsExportOpen(false)} className="btn-secondary" style={{ padding: '12px 24px' }} disabled={isExporting}>
            Cancel
          </button>
          <button onClick={downloadAll} className="btn-primary" style={{ padding: '12px 32px' }} disabled={isExporting}>
            {isExporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
            {isExporting ? 'Exporting...' : 'Download All Slides'}
          </button>
        </div>
      </div>
    </div>
  );
}
