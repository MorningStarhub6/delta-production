import React, { createContext, useContext, useState, useEffect } from 'react';

type TextSize = 'normal' | 'large' | 'extra-large';

interface TextSizeContextType {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
}

const TextSizeContext = createContext<TextSizeContextType | undefined>(undefined);

export function TextSizeProvider({ children }: { children: React.ReactNode }) {
  const [textSize, setTextSizeState] = useState<TextSize>('normal');

  // Load text size preference from localStorage on mount
  useEffect(() => {
    const savedSize = localStorage.getItem('textSize') as TextSize | null;
    if (savedSize && ['normal', 'large', 'extra-large'].includes(savedSize)) {
      setTextSizeState(savedSize);
      applyTextSize(savedSize);
    }
  }, []);

  const setTextSize = (size: TextSize) => {
    setTextSizeState(size);
    localStorage.setItem('textSize', size);
    applyTextSize(size);
  };

  const applyTextSize = (size: TextSize) => {
    const root = document.documentElement;
    switch (size) {
      case 'normal':
        root.style.fontSize = '16px';
        root.classList.remove('text-size-large', 'text-size-extra-large');
        break;
      case 'large':
        root.style.fontSize = '18px';
        root.classList.remove('text-size-extra-large');
        root.classList.add('text-size-large');
        break;
      case 'extra-large':
        root.style.fontSize = '20px';
        root.classList.add('text-size-extra-large');
        break;
    }
  };

  return (
    <TextSizeContext.Provider value={{ textSize, setTextSize }}>
      {children}
    </TextSizeContext.Provider>
  );
}

export function useTextSize() {
  const context = useContext(TextSizeContext);
  if (!context) {
    throw new Error('useTextSize must be used within TextSizeProvider');
  }
  return context;
}
