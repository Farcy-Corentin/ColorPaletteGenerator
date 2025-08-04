import chroma from 'chroma-js'

export type HistoryEntry = {
  palette: chroma.Color[]
  locks: boolean[]
}

export const HarmonyModes = {
  Analogous: 'analogous',
  Complementary: 'complementary',
  Triad: 'triad',
  Monochromatic: 'monochromatic',
} as const

export type HarmonyMode = typeof HarmonyModes[keyof typeof HarmonyModes]


export const ColorFormats = {
  Hex: 'hex',
  RGB: 'rgb',
  HSL: 'hsl',
} as const

export type ColorFormat = typeof ColorFormats[keyof typeof ColorFormats]
