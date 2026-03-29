import { createContext, useContext, useState, ReactNode } from 'react';
import { GiftConfig, SoapConfig, RingConfig } from '../types';

interface GiftContextType {
  giftConfig: GiftConfig;
  updateSoap: (key: keyof SoapConfig, value: string) => void;
  updateRing: (key: keyof RingConfig, value: string) => void;
  resetConfig: () => void;
}

const defaultSoapConfig: SoapConfig = {
  base: '',
  scent: '',
  color: '',
  shape: '',
  engraving: '',
};

const defaultRingConfig: RingConfig = {
  model: '',
  engraving: '',
};

const defaultGiftConfig: GiftConfig = {
  soap: defaultSoapConfig,
  ring: defaultRingConfig,
};

const GiftContext = createContext<GiftContextType | undefined>(undefined);

export function GiftProvider({ children }: { children: ReactNode }) {
  const [giftConfig, setGiftConfig] = useState<GiftConfig>(defaultGiftConfig);

  const updateSoap = (key: keyof SoapConfig, value: string) => {
    setGiftConfig(prev => ({
      ...prev,
      soap: { ...prev.soap, [key]: value },
    }));
  };

  const updateRing = (key: keyof RingConfig, value: string) => {
    setGiftConfig(prev => ({
      ...prev,
      ring: { ...prev.ring, [key]: value },
    }));
  };

  const resetConfig = () => {
    setGiftConfig(defaultGiftConfig);
  };

  return (
    <GiftContext.Provider value={{ giftConfig, updateSoap, updateRing, resetConfig }}>
      {children}
    </GiftContext.Provider>
  );
}

export function useGift() {
  const context = useContext(GiftContext);
  if (!context) {
    throw new Error('useGift must be used within a GiftProvider');
  }
  return context;
}
