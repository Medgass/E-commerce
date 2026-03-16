import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface HomePageSettings {
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  collection1Title: string;
  collection1Subtitle: string;
  collection1Image: string;
  collection2Title: string;
  collection2Subtitle: string;
  collection2Image: string;
  collection3Title: string;
  collection3Subtitle: string;
  collection3Image: string;
}

export const defaultHomePageSettings: HomePageSettings = {
  heroTitle: 'Collection Printemps 2026',
  heroSubtitle: 'Decouvrez notre nouvelle collection exclusive de mode feminine elegante et raffinee.',
  heroButtonText: 'Decouvrir',
  collection1Title: 'Robes',
  collection1Subtitle: 'Elegance et raffinement',
  collection1Image: 'https://images.unsplash.com/photo-1761164920960-2d776a18998c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  collection2Title: 'Casual',
  collection2Subtitle: 'Confort et style',
  collection2Image: 'https://images.unsplash.com/photo-1765436607852-7ae171f0d13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  collection3Title: 'Accessoires',
  collection3Subtitle: 'Les petits details qui comptent',
  collection3Image: 'https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
};

interface HomepageContextType {
  settings: HomePageSettings;
  saveSettings: (newSettings: HomePageSettings) => void;
  resetSettings: () => void;
}

const HomepageContext = createContext<HomepageContextType | undefined>(undefined);

const readSettings = (): HomePageSettings => {
  const saved = localStorage.getItem('homepageSettings');
  return saved ? JSON.parse(saved) : defaultHomePageSettings;
};

export const HomepageProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<HomePageSettings>(() => readSettings());

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'homepageSettings') {
        setSettings(readSettings());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const saveSettings = (newSettings: HomePageSettings) => {
    setSettings(newSettings);
    localStorage.setItem('homepageSettings', JSON.stringify(newSettings));
  };

  const resetSettings = () => {
    setSettings(defaultHomePageSettings);
    localStorage.setItem('homepageSettings', JSON.stringify(defaultHomePageSettings));
  };

  return (
    <HomepageContext.Provider value={{ settings, saveSettings, resetSettings }}>
      {children}
    </HomepageContext.Provider>
  );
};

export const useHomepageSettings = () => {
  const context = useContext(HomepageContext);
  if (!context) {
    throw new Error('useHomepageSettings must be used within a HomepageProvider');
  }
  return context;
};
