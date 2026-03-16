import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface SiteSettings {
  siteName: string;
  logoPath: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  currency: string;
  language: string;
  seoTitle: string;
  seoDescription: string;
}

const STORAGE_KEY = 'siteSettings';

const defaultSiteSettings: SiteSettings = {
  siteName: 'إنت هي',
  logoPath: '/إنت هي.png',
  contactEmail: 'contact@entahi.com',
  contactPhone: '+216 XX XXX XXX',
  contactAddress: 'Tunis, Tunisie',
  currency: 'TND',
  language: 'fr',
  seoTitle: 'إنت هي - Boutique Mode Femme',
  seoDescription: 'Boutique en ligne de mode feminine elegante, moderne et tendance.',
};

interface SiteSettingsContextType {
  settings: SiteSettings;
  saveSettings: (newSettings: SiteSettings) => void;
  resetSettings: () => void;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | undefined>(undefined);

const readSettings = (): SiteSettings => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : defaultSiteSettings;
};

export const SiteSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<SiteSettings>(() => readSettings());

  useEffect(() => {
    document.title = settings.seoTitle;
  }, [settings.seoTitle]);

  const saveSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
  };

  const resetSettings = () => {
    setSettings(defaultSiteSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSiteSettings));
  };

  return (
    <SiteSettingsContext.Provider value={{ settings, saveSettings, resetSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
};

export const useSiteSettings = () => {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider');
  }
  return context;
};
