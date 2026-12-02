'use client'

import React, { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from 'react';
import { translations, Language } from '../data/translations';

type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'language';
const LANGUAGE_EVENT = 'portfolio-language-change';

function subscribeLanguage(callback: () => void) {
    window.addEventListener('storage', callback);
    window.addEventListener(LANGUAGE_EVENT, callback);
    return () => {
        window.removeEventListener('storage', callback);
        window.removeEventListener(LANGUAGE_EVENT, callback);
    };
}

function getLanguageSnapshot(): Language {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'fr';
}

function getServerLanguageSnapshot(): Language {
    return 'fr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
    const language = useSyncExternalStore(
        subscribeLanguage,
        getLanguageSnapshot,
        getServerLanguageSnapshot
    );

    useEffect(() => {
        document.title = language === 'en' ? "Pravin's Portfolio" : "Portfolio de Pravin";
        document.documentElement.lang = language;
    }, [language]);

    const handleSetLanguage = (lang: Language) => {
        localStorage.setItem(STORAGE_KEY, lang);
        window.dispatchEvent(new Event(LANGUAGE_EVENT));
    };

    const t = (path: string): string => {
        const keys = path.split('.');
        let current: unknown = translations[language];

        for (const key of keys) {
            if (typeof current !== 'object' || current === null || !(key in current)) {
                console.warn(`Translation missing for key: ${path}`);
                return path;
            }
            current = (current as Record<string, unknown>)[key];
        }
        return typeof current === 'string' ? current : path;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
