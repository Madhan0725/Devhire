import React, { createContext, useState, useEffect } from 'react';

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [region] = useState('in');
  const [currency] = useState('INR');

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('devhire_language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('devhire_region', 'in');
  }, []);

  useEffect(() => {
    localStorage.setItem('devhire_currency', 'INR');
  }, []);

  useEffect(() => {
    localStorage.setItem('devhire_language', language);
  }, [language]);

  // Format amount or range of salary
  const formatCurrency = (val) => {
    if (!val) return '';
    
    // Check if it already has currency symbols or text
    if (val.includes('₹') || val.includes('$') || val.includes('LPA') || val.includes('p.a.')) {
      return val;
    }

    const symbol = currency === 'INR' ? '₹' : '$';
    const suffix = currency === 'INR' ? ' LPA' : ' p.a.';
    return `${symbol}${val}${suffix}`;
  };

  const getCurrencySymbol = () => {
    return currency === 'INR' ? '₹' : '$';
  };

  const getCurrencySuffix = () => {
    return currency === 'INR' ? 'LPA' : 'p.a.';
  };

  return (
    <SettingsContext.Provider value={{
      region,
      setRegion: () => {},
      currency,
      setCurrency: () => {},
      language,
      setLanguage,
      formatCurrency,
      getCurrencySymbol,
      getCurrencySuffix
    }}>
      {children}
    </SettingsContext.Provider>
  );
};
