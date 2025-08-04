// utils/palette.ts
import chroma, { type Color } from 'chroma-js'

export type HarmonyMode = 'analogous' | 'complementary' | 'triad' | 'monochromatic'

/**
 * Génère une palette de couleurs selon un mode d'harmonie et une couleur de base.
 * @param mode Mode d'harmonie (analogous, complementary, triad, monochromatic)
 * @param baseColor Couleur de base (chroma.Color), par défaut une couleur aléatoire
 * @returns Tableau de couleurs chroma.Color
 */
export function generatePalette(
    mode: HarmonyMode = 'analogous',
    baseColor: Color = chroma.random()
): Color[] {
  const hue = baseColor.get('hsl.h')

  switch (mode) {
    case 'complementary':
      return [baseColor, baseColor.set('hsl.h', (hue + 180) % 360)]
    case 'triad':
      return [
        baseColor,
        baseColor.set('hsl.h', (hue + 120) % 360),
        baseColor.set('hsl.h', (hue + 240) % 360),
      ]
    case 'monochromatic':
      return chroma
          .scale([baseColor.brighten(1.5), baseColor.darken(1.5)])
          .mode('lab')
          .colors(5)
          .map((c) => chroma(c))
    case 'analogous':
    default:
      return [
        baseColor,
        baseColor.set('hsl.h', (hue + 30) % 360),
        baseColor.set('hsl.h', (hue + 60) % 360),
        baseColor.set('hsl.h', (hue + 330) % 360),
        baseColor.set('hsl.h', (hue + 300) % 360),
      ]
  }
}

/**
 * Vérifie le niveau de contraste entre deux couleurs (normes WCAG 2.0).
 * @param color1 Couleur 1 en string (hex, rgb, etc.)
 * @param color2 Couleur 2 en string
 * @returns 'AAA', 'AA' ou 'Fail' selon le ratio de contraste
 */
export function getContrastLevel(color1: string, color2: string): 'AAA' | 'AA' | 'Fail' {
  const ratio = chroma.contrast(color1, color2)

  if (ratio >= 7) return 'AAA' // niveau AAA (7:1)
  if (ratio >= 4.5) return 'AA' // niveau AA (4.5:1)
  return 'Fail' // en dessous
}

export const getRandomVibrantColor = (): Color => {
  return chroma.hsl(Math.random() * 360, 0.7, 0.55)
}

/**
 * Génère une variation naturelle d'une couleur en modifiant légèrement la teinte, la saturation et la luminosité.
 * @param color
 * @return Une nouvelle couleur chroma.Color avec des variations naturelles
 */
export const mutateColor = (color: Color): Color => {
  const [h, s, l] = color.hsl()
  const newHue = (h + Math.random() * 40 - 20 + 360) % 360
  const newSat = Math.max(0.35, Math.min(1, s + (Math.random() - 0.5) * 0.25))
  const newLum = Math.max(0.2, Math.min(0.85, l + (Math.random() - 0.5) * 0.2))
  return chroma.hsl(newHue, newSat, newLum)
}

/**
 * Vérifie si une palette de couleurs est "plate", c'est-à-dire que les couleurs ont une luminosité similaire.
 * @param colors Tableau de couleurs chroma.Color
 * @returns true si la palette est plate, false sinon
 */
export const isFlatPalette = (colors: Color[]): boolean => {
  const lightness = colors.map(c => c.luminance())
  const max = Math.max(...lightness)
  const min = Math.min(...lightness)
  return max - min < 0.05
}