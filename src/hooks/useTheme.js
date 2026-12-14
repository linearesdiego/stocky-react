import { use } from 'react'
import { ThemeContext } from '@/context/ThemeContext.js'

export const useTheme = () => use(ThemeContext)
