import { createContext, useContext, useState } from 'react';

const defaultTheme = {
  primary: '#ef4444', // Cuemath Red
  background: '#ffffff',
  text: '#111827',
  font: 'Inter'
};

const initialCreative = {
  id: 'new-creative',
  format: '1:1', // 1:1, 9:16, 4:5
  theme: defaultTheme,
  slides: [
    {
      id: 'slide-1',
      type: 'hook',
      backgroundRef: 'bg-1', // will map to a generated image
      elements: [
        { id: 'el-1', type: 'text', content: 'Why Kids Forget What They Learn 🧠', style: { fontSize: '48px', fontWeight: '700', color: defaultTheme.text, y: '30%', x: '10%', width: '80%' } }
      ]
    }
  ]
};

const CreativeContext = createContext();

export function CreativeProvider({ children }) {
  const [creative, setCreative] = useState(null); // App starts empty
  const [activeSlideId, setActiveSlideId] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [regeneratingSlideId, setRegeneratingSlideId] = useState(null);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [prompt, setPrompt] = useState('');

  const generateCreative = async (userPrompt) => {
    setIsGenerating(true);
    setPrompt(userPrompt);
    
    // Simulate AI delay
    await new Promise(r => setTimeout(r, 2000));
    
    // Mock the generated structured content
    const currentTheme = creative ? creative.theme : defaultTheme;
    const currentFormat = creative ? creative.format : '1:1';

    const generated = {
      ...initialCreative,
      format: currentFormat,
      slides: [
        {
          id: 'slide-1',
          type: 'hook',
          backgroundRef: 'bg-generate-1',
          elements: [
            { id: 'el-1-icon', type: 'icon', name: 'Brain', style: { color: currentTheme.primary, y: '12%', x: '50%', size: 48, transform: 'translateX(-50%)', zIndex: 2 } },
            { id: 'el-1-1', type: 'text', content: 'The Hidden Mistake', style: { fontSize: '38px', fontWeight: '800', fontFamily: 'Outfit', color: currentTheme.text, y: '26%', x: '5%', width: '90%', textAlign: 'center', lineHeight: '1.1', letterSpacing: '-1px', zIndex: 2 } },
            { id: 'el-1-2', type: 'text', content: 'Destroying Math Scores', style: { fontSize: '24px', fontWeight: '800', fontFamily: 'Outfit', color: currentTheme.primary, y: '52%', x: '5%', width: '90%', textAlign: 'center', lineHeight: '1.1', zIndex: 2 } },
            { id: 'el-1-3', type: 'text', content: 'Why most homework is completely backwards,\nand the 5-minute secret that fixes it.', style: { fontSize: '16px', fontWeight: '500', fontFamily: 'Inter', color: currentTheme.text, opacity: 0.75, y: '72%', x: '10%', width: '80%', textAlign: 'center', lineHeight: '1.5', zIndex: 2 } }
          ]
        },
        {
          id: 'slide-2',
          type: 'build',
          backgroundRef: 'bg-generate-2',
          elements: [
            { id: 'el-2-bar', type: 'shape', style: { width: '6px', height: '65px', background: currentTheme.primary, top: '18%', left: '12%', borderRadius: '3px', zIndex: 2 } },
            { id: 'el-2-icon', type: 'icon', name: 'TrendingDown', style: { color: currentTheme.text, y: '8%', x: '12%', size: 36, opacity: 0.15, zIndex: 2 } },
            { id: 'el-2-1', type: 'text', content: 'The Forgetting\nCurve Is Real', style: { fontSize: '34px', fontWeight: '800', fontFamily: 'Outfit', color: currentTheme.text, y: '18%', x: '16%', width: '74%', lineHeight: '1.1', letterSpacing: '-1px', zIndex: 2 } },
            { id: 'el-2-2', type: 'text', content: 'Without active practice, the brain permanently deletes up to 70% of new information within a single day.', style: { fontSize: '20px', fontWeight: '500', fontFamily: 'Inter', color: currentTheme.text, opacity: 0.85, y: '46%', x: '12%', width: '76%', lineHeight: '1.5', zIndex: 2 } },
            { id: 'el-2-3', type: 'text', content: '"Use it or lose it" isn\'t just a phrase.\nIt is biological survival.', style: { fontSize: '15px', fontWeight: '600', fontFamily: 'Inter', color: currentTheme.text, opacity: 0.6, y: '78%', x: '12%', width: '76%', lineHeight: '1.5', zIndex: 2 } }
          ]
        },
        {
          id: 'slide-3',
          type: 'takeaway',
          backgroundRef: 'bg-generate-3',
          elements: [
            { id: 'el-3-icon', type: 'icon', name: 'Repeat', style: { color: currentTheme.primary, y: '12%', x: '50%', size: 48, transform: 'translateX(-50%)', zIndex: 2 } },
            { id: 'el-3-1', type: 'text', content: 'Spaced Repetition', style: { fontSize: '40px', fontWeight: '800', fontFamily: 'Outfit', color: currentTheme.text, y: '28%', x: '5%', width: '90%', textAlign: 'center', lineHeight: '1.1', letterSpacing: '-1px', zIndex: 2 } },
            { id: 'el-3-2', type: 'text', content: 'THE CHEAT CODE', style: { fontSize: '16px', fontWeight: '800', fontFamily: 'Inter', color: currentTheme.primary, y: '54%', x: '5%', width: '90%', textAlign: 'center', letterSpacing: '3px', zIndex: 2 } },
            { id: 'el-3-3', type: 'text', content: 'Reviewing math concepts at critical intervals interrupts the curve and locks knowledge in forever.', style: { fontSize: '16px', fontWeight: '500', fontFamily: 'Inter', color: currentTheme.text, opacity: 0.8, y: '72%', x: '10%', width: '80%', textAlign: 'center', lineHeight: '1.5', zIndex: 2 } }
          ]
        }
      ]
    };
    
    setCreative(generated);
    setActiveSlideId(generated.slides[0].id);
    setIsGenerating(false);
  };

  const duplicateSlide = (slideId) => {
    if (!creative) return;
    setCreative(prev => {
      const slideToCopy = prev.slides.find(s => s.id === slideId);
      if (!slideToCopy) return prev;
      const idx = prev.slides.indexOf(slideToCopy);
      // Generate deep copy with new ids
      const newSlide = { 
        ...slideToCopy, 
        id: `slide-${Date.now()}`,
        elements: slideToCopy.elements.map(el => ({...el, id: `el-${Date.now()}-${Math.random()}`}))
      };
      const newSlides = [...prev.slides];
      newSlides.splice(idx + 1, 0, newSlide);
      return { ...prev, slides: newSlides };
    });
  };

  const deleteSlide = (slideId) => {
    setCreative(prev => {
      if (prev.slides.length <= 1) return prev; // Prevent deleting last slide
      const newSlides = prev.slides.filter(s => s.id !== slideId);
      if (activeSlideId === slideId) {
        setActiveSlideId(newSlides[0].id);
      }
      return { ...prev, slides: newSlides };
    });
  };

  const regenerateSlide = async (slideId) => {
    setRegeneratingSlideId(slideId);
    await new Promise(r => setTimeout(r, 800)); // AI simulation
    setCreative(prev => {
      const newSlides = prev.slides.map(s => {
        if (s.id !== slideId) return s;
        // Mock regenerate: shift shapes or slightly modify look
        const newElements = s.elements.map(el => {
           if (el.type === 'shape') {
             // slight color/position shift
             return { 
               ...el, 
               style: { 
                 ...el.style, 
                 opacity: el.style.opacity ? parseFloat(el.style.opacity) * 0.9 : 0.8,
                 transform: el.style.transform ? el.style.transform + ' scale(1.05)' : 'scale(1.05)'
               } 
             };
           }
           if (el.type === 'icon') {
               // mock toggle generic icon
               return { ...el, name: el.name === 'Brain' ? 'Sparkles' : 'Brain' };
           }
           return el;
        });
        return { ...s, elements: newElements };
      });
      return { ...prev, slides: newSlides };
    });
    setRegeneratingSlideId(null);
  };

  const optimizeHook = async () => {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    setCreative(prev => {
      const newSlides = [...prev.slides];
      const hookSlideIndex = newSlides.findIndex(s => s.type === 'hook');
      if (hookSlideIndex !== -1) {
         newSlides[hookSlideIndex] = {
           ...newSlides[hookSlideIndex],
           elements: newSlides[hookSlideIndex].elements.map(el => {
             if (el.content === 'The Hidden Mistake') return { ...el, content: 'The Brutal Truth', style: { ...el.style, fontSize: '42px', y: '26%' } };
             if (el.content === 'Destroying Math Scores') return { ...el, content: 'About School Homework', style: { ...el.style, fontSize: '24px', y: '52%' } };
             if (el.content?.includes('homework is completely backwards')) return { ...el, content: 'Why 90% of practice time is automatically erased,\nand the biological cheat code to stop it.', style: { ...el.style, fontSize: '15px', y: '72%' } };
             return el;
           })
         };
      }
      return { ...prev, slides: newSlides };
    });
    setIsGenerating(false);
  };

  const autoTheme = async () => {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 800));
    // Determine dynamic color based on "math / science" context
    const dynamicThemeColor = '#8b5cf6'; // Creative Neuroscience Purple
    updateTheme({ primary: dynamicThemeColor });
    setIsGenerating(false);
  };

  const updateTheme = (newTheme) => {
    setCreative(prev => ({ ...prev, theme: { ...prev.theme, ...newTheme } }));
  };

  const updateFormat = (format) => {
    setCreative(prev => ({ ...prev, format }));
  };

  const updateElement = (slideId, elementId, newContent) => {
    setCreative(prev => {
      const newSlides = prev.slides.map(slide => {
        if (slide.id !== slideId) return slide;
        return {
          ...slide,
          elements: slide.elements.map(el => el.id === elementId ? { ...el, content: newContent } : el)
        };
      });
      return { ...prev, slides: newSlides };
    });
  };

  return (
    <CreativeContext.Provider value={{
      creative,
      activeSlideId,
      setActiveSlideId,
      isGenerating,
      regeneratingSlideId,
      isExportOpen,
      setIsExportOpen,
      generateCreative,
      regenerateSlide,
      duplicateSlide,
      deleteSlide,
      optimizeHook,
      autoTheme,
      updateTheme,
      updateFormat,
      updateElement,
      prompt
    }}>
      {children}
    </CreativeContext.Provider>
  );
}

export const useCreative = () => useContext(CreativeContext);
