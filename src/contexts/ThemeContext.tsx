import React, { createContext, useContext, useState, useEffect } from 'react'
import {
  type DesignSystem,
  type ColorMode,
  DESIGN_SYSTEM_OPTIONS,
  type DesignSystemOption,
} from '../types/theme'

interface ThemeContextType {
  designSystem: DesignSystem
  setDesignSystem: (ds: DesignSystem) => void
  colorMode: ColorMode
  setColorMode: (mode: ColorMode) => void
  toggleColorMode: () => void
  isDark: boolean
  currentSystemOption: DesignSystemOption
}

const DS_STORAGE_KEY = 'ai_iq_design_system_v3'
const MODE_STORAGE_KEY = 'ai_iq_color_mode_v3'

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [designSystem, setDesignSystemState] = useState<DesignSystem>(() => {
    try {
      const saved = localStorage.getItem(DS_STORAGE_KEY)
      if (saved === 'liquid-glass' || saved === 'material-3' || saved === 'fluent-2') {
        return saved
      }
    } catch {}
    return 'liquid-glass'
  })

  const [colorMode, setColorModeState] = useState<ColorMode>(() => {
    try {
      const saved = localStorage.getItem(MODE_STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
      if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark'
      }
    } catch {}
    return 'light'
  })

  const isDark = colorMode === 'dark'

  useEffect(() => {
    try {
      localStorage.setItem(DS_STORAGE_KEY, designSystem)
      localStorage.setItem(MODE_STORAGE_KEY, colorMode)
    } catch {}

    const root = document.documentElement
    root.setAttribute('data-design', designSystem)
    root.setAttribute('data-mode', colorMode)
    // Keep data-theme for composite selectors if needed
    root.setAttribute('data-theme', `${designSystem}-${colorMode}`)

    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [designSystem, colorMode, isDark])

  const setDesignSystem = (ds: DesignSystem) => setDesignSystemState(ds)
  const setColorMode = (mode: ColorMode) => setColorModeState(mode)
  const toggleColorMode = () => setColorModeState(prev => (prev === 'light' ? 'dark' : 'light'))

  const currentSystemOption =
    DESIGN_SYSTEM_OPTIONS.find(opt => opt.id === designSystem) || DESIGN_SYSTEM_OPTIONS[0]

  return (
    <ThemeContext.Provider
      value={{
        designSystem,
        setDesignSystem,
        colorMode,
        setColorMode,
        toggleColorMode,
        isDark,
        currentSystemOption,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
