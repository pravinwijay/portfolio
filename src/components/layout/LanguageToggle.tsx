'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

function FrenchFlag({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 34" className={className} aria-hidden="true">
            <defs>
                <clipPath id="fr-pill-clip">
                    <rect width="48" height="34" rx="9" ry="9" />
                </clipPath>
            </defs>
            <g clipPath="url(#fr-pill-clip)">
                <rect width="16" height="34" x="0" y="0" fill="#002654" />
                <rect width="16" height="34" x="16" y="0" fill="#FFFFFF" />
                <rect width="16" height="34" x="32" y="0" fill="#CE1126" />
            </g>
            <rect
                x="0.5"
                y="0.5"
                width="47"
                height="33"
                rx="8.5"
                ry="8.5"
                fill="none"
                stroke="currentColor"
                className="text-black/10 dark:text-white/15"
                strokeWidth="1"
            />
        </svg>
    )
}

function EnglishFlag({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 34" className={className} aria-hidden="true">
            <defs>
                <clipPath id="uk-pill-clip">
                    <rect width="48" height="34" rx="9" ry="9" />
                </clipPath>
            </defs>
            <g clipPath="url(#uk-pill-clip)">
                <rect width="48" height="34" fill="#012169" />
                {/* White diagonals */}
                <path d="M-4,-2 L52,36 M52,-2 L-4,36" stroke="#FFFFFF" strokeWidth="7" />
                {/* Red diagonals */}
                <path d="M-4,-2 L52,36 M52,-2 L-4,36" stroke="#C8102E" strokeWidth="3.5" />
                {/* White central cross */}
                <path d="M24,0 V34 M0,17 H48" stroke="#FFFFFF" strokeWidth="11" />
                {/* Red central cross */}
                <path d="M24,0 V34 M0,17 H48" stroke="#C8102E" strokeWidth="6.5" />
            </g>
            <rect
                x="0.5"
                y="0.5"
                width="47"
                height="33"
                rx="8.5"
                ry="8.5"
                fill="none"
                stroke="currentColor"
                className="text-black/10 dark:text-white/15"
                strokeWidth="1"
            />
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
                className="w-10 h-7 hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center justify-center drop-shadow-sm"
                aria-label={`Langue actuelle : ${currentLang.label}`}
                title={currentLang.label}
            >
                <CurrentFlag className="w-full h-full" />
            </button>

            <motion.div
                initial={false}
                animate={isOpen ? "open" : "closed"}
                variants={{
                    open: { opacity: 1, y: 0, pointerEvents: "auto", display: "block" },
                    closed: { opacity: 0, y: -6, pointerEvents: "none", transitionEnd: { display: "none" } }
                }}
                transition={{ duration: 0.18 }}
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5"
            >
                <div className="flex flex-col gap-2 items-center">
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
                                className="w-10 h-7 hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center justify-center drop-shadow-md"
                                aria-label={lang.label}
                                title={lang.label}
                            >
                                <FlagIcon className="w-full h-full" />
                            </button>
                        )
                    })}
                </div>
            </motion.div>
        </div>
    )
}
