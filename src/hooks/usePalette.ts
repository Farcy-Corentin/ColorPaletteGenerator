import { useState } from 'react'
import type { HarmonyMode } from '../types/types.ts'
import chroma, { type Color } from 'chroma-js'
import { generatePalette } from '../utils/palette.ts'

export function usePalette(initialMode: HarmonyMode) {
  const [mode, setMode] = useState(initialMode)
  const [palette, setPalette] = useState<Color[]>(() => generatePalette(initialMode))
  const [lockedColors, setLockedColors] = useState<boolean[]>(new Array(5).fill(false))
  const [darkMode, setDarkMode] = useState(false)

  const regeneratePalette = () => {
    const base = chroma.random()
    const newColors = generatePalette(mode, base)

    const mixed = palette.map((oldColor, i) =>
        lockedColors[i] ? oldColor : newColors[i % newColors.length]
    )

    setPalette(mixed)
  }

  const toggleLock = (index: number) => {
    setLockedColors(prev => prev.map((v, i) => (i === index ? !v : v)))
  }

  const changeMode = (newMode: HarmonyMode) => {
    setMode(newMode)
    const newPalette = generatePalette(newMode)
    setPalette(newPalette)
    setLockedColors(new Array(newPalette.length).fill(false))
  }

  const applyDarkMode = (colors: Color[], forceDark?: boolean): Color[] => {
    const useDark = typeof forceDark === 'boolean' ? forceDark : darkMode
    if (!useDark) return colors
    return colors.map(c => c.darken(1.5).saturate(0.5))
  }

  const setPaletteState = (palette: Color[], locks: boolean[]) => {
    setPalette(palette)
    setLockedColors(locks)
  }

  return {
    palette,
    lockedColors,
    toggleLock,
    regeneratePalette,
    applyDarkMode,
    darkMode,
    setDarkMode,
    mode,
    changeMode,
    setPaletteState,
  }
}
