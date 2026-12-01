import { IconType } from 'react-icons'
import { LucideIcon } from 'lucide-react'

export interface Project {
    title: string
    description: string
    tags: string[]
    links: {
        demo: string
        repo: string
    }
    image: string
    category?: 'data' | 'dev'
}

export interface Tool {
    name: string
    hoverKey: string
    icon: IconType | LucideIcon | string
    color: string
}
