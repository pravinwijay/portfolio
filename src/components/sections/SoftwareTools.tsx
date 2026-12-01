'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { PiBoxingGlove } from 'react-icons/pi'
import { FaCamera } from 'react-icons/fa6'
import { LuLibrary } from 'react-icons/lu'
import { useLanguage } from '../../context/LanguageContext'
import { getImagePath } from '../../utils/basePath'
import { TOOLS } from '../../constants/tools'

type Tab = 'dev' | 'offline'

const BOOKS = [
    { title: "L'Alchimiste", author: 'Paulo Coelho' },
    { title: 'La Femme de Ménage', author: 'Freida McFadden' },
    { title: 'La vie heureuse', author: 'David Foenkinos' },
    { title: 'Les Cerfs-Volants de Kaboul', author: 'Khaled Hosseini' },
    { title: 'Les Poupées', author: 'Alexis Laipsker' },
    { title: 'Les silences des pères', author: 'Rachid Benzine' },
    { title: 'Siddhartha', author: 'Hermann Hesse' },
    { title: "Voyage au bout de l'enfance", author: 'Rachid Benzine' },
].sort((a, b) => a.title.localeCompare(b.title, 'fr'))

const INITIAL_BOOKS_SHOWN = 4

export function SoftwareTools() {
    const { t } = useLanguage()
    const [activeTab, setActiveTab] = useState<Tab>('dev')
    const [hoveredId, setHoveredId] = useState<string | null>(null)
    const [booksExpanded, setBooksExpanded] = useState(false)

    const hobbies = [
        {
            id: 'muay-thai',
            name: 'Muay Thai',
            hoverText: t('tools.hoverMuayThai'),
            icon: PiBoxingGlove,
            color: 'group-hover:text-red-500',
        },
        {
            id: 'photo',
            name: 'Street Photography',
            hoverText: t('tools.hoverPhoto'),
            icon: FaCamera,
            color: 'group-hover:text-sky-500',
        },
        {
            id: 'reading',
            name: t('tools.reading'),
            isBooks: true,
            icon: LuLibrary,
            color: 'group-hover:text-emerald-500',
        },
    ]

    const tabClass = (tab: Tab) =>
        `text-2xl md:text-3xl transition-colors cursor-pointer text-left ${
            activeTab === tab
                ? 'font-bold text-zinc-900 dark:text-white'
                : 'font-medium text-zinc-400 dark:text-zinc-600 hover:text-zinc-500 dark:hover:text-zinc-400'
        }`

    const initialBooks = BOOKS.slice(0, INITIAL_BOOKS_SHOWN)
    const extraBooks = BOOKS.slice(INITIAL_BOOKS_SHOWN)

    return (
        <section className="px-5 sm:px-6 lg:px-24 pt-16 md:pt-20 pb-36 md:pb-40 bg-gray-50 dark:bg-zinc-950 transition-colors border-t border-zinc-200 dark:border-white/5">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 mb-12">
                <button
                    type="button"
                    onClick={() => {
                        setActiveTab('dev')
                        setHoveredId(null)
                        setBooksExpanded(false)
                    }}
                    aria-pressed={activeTab === 'dev'}
                    className={tabClass('dev')}
                >
                    {t('tools.title')}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setActiveTab('offline')
                        setHoveredId(null)
                        setBooksExpanded(false)
                    }}
                    aria-pressed={activeTab === 'offline'}
                    className={tabClass('offline')}
                >
                    {t('tools.offlineTitle')}
                </button>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'dev' ? (
                    <motion.div
                        key="dev"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-2 sm:grid-cols-5 gap-6 md:gap-8 max-w-5xl mx-auto items-start justify-items-center"
                    >
                        {TOOLS.map((tool, i) => {
                            const isHovered = hoveredId === tool.name
                            return (
                                <motion.div
                                    key={tool.name}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.08 }}
                                    onMouseEnter={() => setHoveredId(tool.name)}
                                    onMouseLeave={() => setHoveredId(null)}
                                    onClick={() => setHoveredId(prev => (prev === tool.name ? null : tool.name))}
                                    className="w-full flex flex-col items-center gap-4 group cursor-pointer select-none"
                                >
                                    {typeof tool.icon === 'string' ? (
                                        <div className="relative w-12 h-12 md:w-16 md:h-16 grayscale group-hover:grayscale-0 transition-all duration-300">
                                            <Image
                                                src={getImagePath(tool.icon)}
                                                alt={tool.name}
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                    ) : (
                                        <tool.icon className={`text-5xl md:text-6xl text-zinc-400 dark:text-zinc-600 transition-colors duration-300 ${tool.color}`} />
                                    )}

                                    <div className="min-h-[2.75rem] flex items-start justify-center text-center px-1">
                                        <AnimatePresence mode="wait" initial={false}>
                                            {isHovered ? (
                                                <motion.span
                                                    key="hover"
                                                    initial={{ opacity: 0, y: 4, filter: 'blur(3px)' }}
                                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                    exit={{ opacity: 0, y: -4, filter: 'blur(3px)' }}
                                                    transition={{ duration: 0.18, ease: 'easeOut' }}
                                                    className="text-xs md:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug"
                                                >
                                                    {t(tool.hoverKey)}
                                                </motion.span>
                                            ) : (
                                                <motion.span
                                                    key="default"
                                                    initial={{ opacity: 0, y: -4, filter: 'blur(3px)' }}
                                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                    exit={{ opacity: 0, y: 4, filter: 'blur(3px)' }}
                                                    transition={{ duration: 0.16, ease: 'easeOut' }}
                                                    className="text-sm font-medium text-zinc-500 dark:text-zinc-400"
                                                >
                                                    {tool.name}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                ) : (
                    <motion.div
                        key="offline"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 max-w-3xl mx-auto items-start justify-items-center"
                    >
                        {hobbies.map((hobby, i) => {
                            const isHovered = hoveredId === hobby.id
                            return (
                                <motion.div
                                    key={hobby.id}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.08 }}
                                    onMouseEnter={() => setHoveredId(hobby.id)}
                                    onMouseLeave={() => {
                                        setHoveredId(null)
                                        if (hobby.isBooks) setBooksExpanded(false)
                                    }}
                                    onClick={() => {
                                        setHoveredId(prev => {
                                            const next = prev === hobby.id ? null : hobby.id
                                            if (!next && hobby.isBooks) setBooksExpanded(false)
                                            return next
                                        })
                                    }}
                                    className="relative w-full flex flex-col items-center gap-4 group cursor-pointer select-none"
                                >
                                    <hobby.icon className={`text-5xl md:text-6xl text-zinc-400 dark:text-zinc-600 transition-colors duration-300 ${hobby.color}`} />

                                    <div className="min-h-[2.75rem] flex items-start justify-center text-center px-1 w-full">
                                        <AnimatePresence mode="wait" initial={false}>
                                            {isHovered ? (
                                                hobby.isBooks ? (
                                                    <motion.div
                                                        key="books"
                                                        initial={{ opacity: 0, y: 6, filter: 'blur(3px)' }}
                                                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                        exit={{ opacity: 0, y: -4, filter: 'blur(3px)' }}
                                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="absolute top-[3.75rem] md:top-[4.25rem] left-1/2 -translate-x-1/2 z-30 pt-2 w-72 sm:w-80 cursor-default"
                                                    >
                                                        <div className="rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/80 dark:border-white/10 px-4 py-3 shadow-lg text-left space-y-1.5">
                                                            {initialBooks.map((book) => (
                                                                <p key={book.title} className="text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                                                                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                                        {book.title}
                                                                    </strong>
                                                                    {' · '}
                                                                    <span>{book.author}</span>
                                                                </p>
                                                            ))}

                                                            <AnimatePresence initial={false}>
                                                                {booksExpanded && (
                                                                    <motion.div
                                                                        initial={{ opacity: 0, height: 0 }}
                                                                        animate={{ opacity: 1, height: 'auto' }}
                                                                        exit={{ opacity: 0, height: 0 }}
                                                                        transition={{ duration: 0.22, ease: 'easeOut' }}
                                                                        className="overflow-hidden space-y-1.5"
                                                                    >
                                                                        {extraBooks.map((book) => (
                                                                            <p key={book.title} className="text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                                                                                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                                                    {book.title}
                                                                                </strong>
                                                                                {' · '}
                                                                                <span>{book.author}</span>
                                                                            </p>
                                                                        ))}
                                                                    </motion.div>
                                                                )}
                                                            </AnimatePresence>

                                                            {extraBooks.length > 0 && (
                                                                <div className="pt-1 flex justify-center">
                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation()
                                                                            setBooksExpanded(prev => !prev)
                                                                        }}
                                                                        aria-expanded={booksExpanded}
                                                                        aria-label={booksExpanded ? 'Réduire la liste de livres' : 'Voir tous les livres'}
                                                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-500/15 dark:hover:bg-emerald-500/20 text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-xs font-medium transition-colors cursor-pointer"
                                                                    >
                                                                        {booksExpanded ? (
                                                                            <Minus className="w-3.5 h-3.5" />
                                                                        ) : (
                                                                            <>
                                                                                <Plus className="w-3.5 h-3.5" />
                                                                                <span>{extraBooks.length}</span>
                                                                            </>
                                                                        )}
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                ) : (
                                                    <motion.span
                                                        key="hover"
                                                        initial={{ opacity: 0, y: 4, filter: 'blur(3px)' }}
                                                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                        exit={{ opacity: 0, y: -4, filter: 'blur(3px)' }}
                                                        transition={{ duration: 0.18, ease: 'easeOut' }}
                                                        className="text-xs md:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug"
                                                    >
                                                        {hobby.hoverText}
                                                    </motion.span>
                                                )
                                            ) : (
                                                <motion.span
                                                    key="default"
                                                    initial={{ opacity: 0, y: -4, filter: 'blur(3px)' }}
                                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                    exit={{ opacity: 0, y: 4, filter: 'blur(3px)' }}
                                                    transition={{ duration: 0.16, ease: 'easeOut' }}
                                                    className="text-sm font-medium text-zinc-500 dark:text-zinc-400"
                                                >
                                                    {hobby.name}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
