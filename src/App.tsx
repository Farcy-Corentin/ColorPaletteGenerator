import { useEffect, useState } from 'react'
import chroma, { type Color } from 'chroma-js'
import { ColorFormats, HarmonyModes, type ColorFormat, type HarmonyMode } from './types/types'
import { usePalette } from './hooks/usePalette'
import { usePaletteHistory } from './hooks/usePaletteHistory'
import PaletteHistory from './components/PaletteHistory'
import { ColorBox } from './components/ColorBox'
import AutoGenerator from './components/AutoGenerator'
import { AnimatePresence, motion } from 'motion/react'
import { generatePalette } from './utils/palette'
import { ExportCSS } from './components/ExportCSS.tsx'

export default function App() {
  const [format, setFormat] = useState<ColorFormat>(ColorFormats.Hex)
  const harmonyModes = Object.values(HarmonyModes) as HarmonyMode[]
  const colorFormats = Object.values(ColorFormats) as ColorFormat[]

  const {
    palette,
    darkMode,
    setDarkMode,
    lockedColors,
    toggleLock,
    applyDarkMode,
    mode,
    changeMode,
    setPaletteState,
  } = usePalette(HarmonyModes.Analogous)

  const {
    history,
    currentIndex,
    add,
    goTo,
  } = usePaletteHistory({palette, locks: lockedColors})

  const generateAndAddHistory = (locksToUse = lockedColors) => {
    const baseColor = chroma.random()
    const newColors = generatePalette(mode, baseColor)

    const mixed = locksToUse.some(Boolean)
                  ? palette.map((oldColor, i) => (locksToUse[i] ? oldColor : newColors[i]))
                  : newColors

    setPaletteState(mixed, locksToUse)
    add({palette: mixed, locks: locksToUse})
  }

  const handleModeChange = (newMode: HarmonyMode) => {
    const newPalette = generatePalette(newMode, chroma.random())
    const newLocks = new Array(newPalette.length).fill(false)
    changeMode(newMode)
    setPaletteState(newPalette, newLocks)
    add({palette: newPalette, locks: newLocks})
  }

  useEffect(() => {
    const entry = history[currentIndex]
    if (entry && (entry.palette !== palette || entry.locks !== lockedColors)) {
      setPaletteState(entry.palette, entry.locks)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex])

  const generateGradient = (colors: Color[]) =>
      `linear-gradient(to bottom right, ${ colors.map(c => c.hex()).join(', ') })`

  const exportJSON = () => {
    const light = applyDarkMode(palette, false).map(c => c.hex())
    const dark = applyDarkMode(palette, true).map(c => c.hex())

    const content = JSON.stringify({light, dark}, null, 2)
    const blob = new Blob([content], {type: 'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'palette.json'
    a.click()
  }

  const displayColors = applyDarkMode(palette)

  return (
      <div className={ `${ darkMode ? 'dark' : '' }` }>
        <div
            className="min-h-screen text-gray-100 font-sans px-6 py-6 transition-colors duration-500 relative overflow-hidden"
            style={ {backgroundImage: generateGradient(displayColors)} }
        >
          <div className="relative z-0 max-w-6xl mx-auto">
            <div className="bg-white/20 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl mb-8 text-center">
              <h1 className="text-4xl font-extrabold mb-6">🎨 Color Palette Generator</h1>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <select
                    value={ mode }
                    onChange={ e => handleModeChange(e.target.value as HarmonyMode) }
                    className="bg-white/20 text-white px-4 py-2 rounded shadow backdrop-blur-md"
                >
                  { harmonyModes.map(mode => (
                      <option className="bg-gray-800" key={ mode } value={ mode }>
                        { mode }
                      </option>
                  )) }
                </select>
                <select
                    value={ format }
                    onChange={ e => setFormat(e.target.value as ColorFormat) }
                    className="bg-white/20 text-white px-4 py-2 rounded shadow backdrop-blur-md"
                >
                  { colorFormats.map(colorFormat => (
                      <option className="bg-gray-800" key={ colorFormat } value={ colorFormat }>
                        { colorFormat.toUpperCase() }
                      </option>
                  )) }
                </select>
                <button
                    onClick={ () => generateAndAddHistory() }
                    className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded shadow"
                >
                  Nouvelle palette
                </button>
                <button
                    onClick={ exportJSON }
                    className="bg-green-600 hover:bg-green-700 transition text-white px-4 py-2 rounded shadow"
                >
                  Export JSON
                </button>
                <button
                    onClick={ () => setDarkMode(!darkMode) }
                    className="bg-gray-800 hover:bg-gray-700 transition text-white px-4 py-2 rounded shadow"
                >
                  { darkMode ? '☀️ Light' : '🌙 Dark' }
                </button>
              </div>
              <PaletteHistory
                  history={ history.map(h => h.palette) }
                  currentIndex={ currentIndex }
                  goTo={ goTo }
              />

              <AnimatePresence mode="wait">
                <motion.div
                    key={ mode + format + darkMode }
                    initial={ {opacity: 0} }
                    animate={ {opacity: 1} }
                    exit={ {opacity: 0} }
                    transition={ {duration: 0.35} }
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
                >
                  { displayColors.map((color, i) => (
                      <ColorBox
                          key={ color.hex() + i }
                          color={ color.hex() }
                          locked={ lockedColors[i] || false }
                          onToggleLock={ () => toggleLock(i) }
                          format={ format }
                      />
                  )) }
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <ExportCSS colors={ palette } mode={ mode }/>
        </div>
        <AutoGenerator
            onGenerate={ () => generateAndAddHistory() }
            locked={ lockedColors }
            toggleLock={ toggleLock }
        />
      </div>
  )
}
