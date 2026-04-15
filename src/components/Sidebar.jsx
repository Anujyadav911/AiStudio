import React from 'react';
import { LayoutDashboard, Image, Layers, Settings, Plus, Sparkles } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="panel sidebar" style={{ width: '80px', alignItems: 'center', padding: '24px 0', zIndex: 20 }}>
      <div className="flex flex-col items-center gap-4 w-full">
        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--brand-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
          <Sparkles size={24} color="white" />
        </div>
        
        <button className="btn-icon" style={{ color: 'var(--brand-red)', background: 'rgba(239, 68, 68, 0.1)' }}>
          <Plus size={24} />
        </button>
        
        <div style={{ height: '1px', width: '32px', background: 'var(--border-color)', margin: '8px 0' }} />
        
        <button className="btn-icon">
          <LayoutDashboard size={24} />
        </button>
        <button className="btn-icon">
          <Image size={24} />
        </button>
        <button className="btn-icon">
          <Layers size={24} />
        </button>
      </div>
      
      <div className="flex flex-col items-center gap-4 w-full" style={{ marginTop: 'auto' }}>
        <button className="btn-icon">
          <Settings size={24} />
        </button>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(45deg, #fcd34d, #ef4444)', marginTop: '8px' }} />
      </div>
    </div>
  );
}
