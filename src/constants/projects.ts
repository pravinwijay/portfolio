import { Project } from '@/types'

export const PROJECTS: Project[] = [
    {
        title: "PW Cakes",
        description: "Application e-commerce moderne pour une pâtissière, créée avec React.",
        tags: ["React", "Vite", "Tailwind"],
        links: { demo: "#", repo: "https://github.com/pravinwijay/pwcakes-react" },
        image: "/images/projects/pw-cakes.png",
        category: "dev"
    },
    {
        title: "Fake Spotify",
        description: "Un clone de l'interface Spotify pour explorer les fonctionnalités de Next.js.",
        tags: ["Next.js", "TypeScript", "Tailwind"],
        links: { demo: "#", repo: "https://github.com/pravinwijay/spotify" },
        image: "/images/projects/spotify.png",
        category: "dev"
    }
]
