import { SiDassaultsystemes, SiFigma, SiBlender, SiDavinciresolve } from 'react-icons/si'
import { Tool } from '@/types'

export const TOOLS: Tool[] = [
    { name: "SolidWorks", hoverKey: "tools.hoverSolidworks", icon: SiDassaultsystemes, color: "group-hover:text-red-500" },
    { name: "Figma", hoverKey: "tools.hoverFigma", icon: SiFigma, color: "group-hover:text-purple-500" },
    { name: "Blender", hoverKey: "tools.hoverBlender", icon: SiBlender, color: "group-hover:text-orange-500" },
    { name: "DaVinci Resolve", hoverKey: "tools.hoverDavinci", icon: SiDavinciresolve, color: "group-hover:text-blue-500" },
    { name: "Affinity", hoverKey: "tools.hoverAffinity", icon: "/images/projects/affinity.png", color: "group-hover:text-blue-500" },
]
