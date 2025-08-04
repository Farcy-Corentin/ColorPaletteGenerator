// src/components/AccessibilityTest.tsx
import type { FC } from 'react'
import chroma from 'chroma-js'

interface AccessibilityTestProps {
  colors: string[]
}

type ContrastResult = {
  color1: string
  color2: string
  contrast: number
  normalTextAA: boolean
  normalTextAAA: boolean
  largeTextAA: boolean
  largeTextAAA: boolean
}

const getContrastResults = (colors: string[]): ContrastResult[] => {
  const results: ContrastResult[] = []

  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      const c1 = colors[i]
      const c2 = colors[j]
      const contrast = chroma.contrast(c1, c2)

      results.push({
        color1: c1,
        color2: c2,
        contrast,
        normalTextAA: contrast >= 4.5,
        normalTextAAA: contrast >= 7,
        largeTextAA: contrast >= 3,
        largeTextAAA: contrast >= 4.5,
      })
    }
  }

  return results
}

export const AccessibilityTest: FC<AccessibilityTestProps> = ({ colors }) => {
  const results = getContrastResults(colors)

  return (
      <section className="mb-6 p-4 bg-white/20 rounded-lg shadow-inner text-sm">
        <h2 className="text-xl font-semibold mb-3 text-center">🔍 Test d’accessibilité (contraste WCAG)</h2>
        <table className="w-full table-auto border-collapse border border-gray-400 text-center">
          <thead>
          <tr className="bg-gray-700 text-white">
            <th className="border border-gray-400 p-1">Couleur 1</th>
            <th className="border border-gray-400 p-1">Couleur 2</th>
            <th className="border border-gray-400 p-1">Contraste</th>
            <th className="border border-gray-400 p-1">Texte normal AA</th>
            <th className="border border-gray-400 p-1">Texte normal AAA</th>
            <th className="border border-gray-400 p-1">Texte large AA</th>
            <th className="border border-gray-400 p-1">Texte large AAA</th>
          </tr>
          </thead>
          <tbody>
          {results.map(({ color1, color2, contrast, normalTextAA, normalTextAAA, largeTextAA, largeTextAAA }, idx) => (
              <tr key={`${color1}-${color2}-${idx}`} className="even:bg-white/30 odd:bg-white/10">
                <td className="border border-gray-400 p-1" style={{ backgroundColor: color1, color: chroma(color1).luminance() > 0.5 ? '#000' : '#fff' }}>
                  {chroma(color1).hex()}
                </td>
                <td className="border border-gray-400 p-1" style={{ backgroundColor: color2, color: chroma(color2).luminance() > 0.5 ? '#000' : '#fff' }}>
                  {chroma(color2).hex()}
                </td>
                <td className="border border-gray-400 p-1">{contrast.toFixed(2)}</td>
                <td className={`border border-gray-400 p-1 font-semibold ${normalTextAA ? 'text-green-600' : 'text-red-600'}`}>
                  {normalTextAA ? '✔' : '✘'}
                </td>
                <td className={`border border-gray-400 p-1 font-semibold ${normalTextAAA ? 'text-green-600' : 'text-red-600'}`}>
                  {normalTextAAA ? '✔' : '✘'}
                </td>
                <td className={`border border-gray-400 p-1 font-semibold ${largeTextAA ? 'text-green-600' : 'text-red-600'}`}>
                  {largeTextAA ? '✔' : '✘'}
                </td>
                <td className={`border border-gray-400 p-1 font-semibold ${largeTextAAA ? 'text-green-600' : 'text-red-600'}`}>
                  {largeTextAAA ? '✔' : '✘'}
                </td>
              </tr>
          ))}
          </tbody>
        </table>
      </section>
  )
}
