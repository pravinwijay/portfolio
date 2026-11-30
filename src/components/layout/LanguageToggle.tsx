'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

function FrenchFlag({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 36 24" className={className} aria-hidden="true">
            <rect width="12" height="24" x="0" y="0" fill="#002395" />
            <rect width="12" height="24" x="12" y="0" fill="#FFFFFF" />
            <rect width="12" height="24" x="24" y="0" fill="#ED2939" />
        </svg>
    )
}

function EnglishFlag({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
            <clipPath id="uk-clip">
                <rect width="60" height="40" />
            </clipPath>
            <g clipPath="url(#uk-clip)">
                <rect width="60" height="40" fill="#012169" />
                <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
                <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4.5" />
                <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="13" />
                <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="8" />
            </g>
        </svg>
    )
}

const LANGUAGES = [
    { code: 'fr', label: 'Français', Flag: FrenchFlag },
    { code: 'en', label: 'English', Flag: EnglishFlag },
] as const

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage()
    const [isOpen, setIsOpen] = useState(false)

    const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0]
    const CurrentFlag = currentLang.Flag

    return (
        <div
            className="relative flex items-center"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button
                type="button"
                onClick={() => setIsOpen(prev => !prev)}
                className="w-9 h-6 rounded-md overflow-hidden border border-zinc-300/80 dark:border-white/20 shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center justify-center"
                aria-label={`Langue actuelle : ${currentLang.label}`}
                title={currentLang.label}
            >
                <CurrentFlag className="w-full h-full object-cover" />
            </button>

            <motion.div
                initial={false}
                animate={isOpen ? "open" : "closed"}
                variants={{
                    open: { opacity: 1, y: 0, pointerEvents: "auto", display: "block" },
                    closed: { opacity: 0, y: -8, pointerEvents: "none", transitionEnd: { display: "none" } }
                }}
                transition={{ duration: 0.18 }}
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
            >
                <div className="flex flex-col gap-1.5 rounded-xl p-1.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200 dark:border-white/10 shadow-lg items-center">
                    {LANGUAGES.filter(l => l.code !== language).map((lang) => {
                        const FlagIcon = lang.Flag
                        return (
                            <button
                                key={lang.code}
                                type="button"
                                onClick={() => {
                                    setLanguage(lang.code)
                                    setIsOpen(false)
                                }}
                                className="w-9 h-6 rounded-md overflow-hidden border border-zinc-300/80 dark:border-white/20 shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center justify-center"
                                aria-label={lang.label}
                                title={lang.label}
                            >
                                <FlagIcon className="w-full h-full object-cover" />
                            </button>
                        )
                    })}
                </div>
            </motion.div>
        </div>
    )
}
