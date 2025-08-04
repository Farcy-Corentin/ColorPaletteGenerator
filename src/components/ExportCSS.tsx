import { type FC, useState } from 'react'
import type { Color } from 'chroma-js'
import { usePalette } from '../hooks/usePalette.ts'
import type { HarmonyMode } from '../types/types.ts'

interface ExportCSSProps {
  colors: Color[]
  mode: HarmonyMode
}

export const ExportCSS: FC<ExportCSSProps> = ({colors, mode}) => {
  const [copied, setCopied] = useState(false)
  const {applyDarkMode} = usePalette(mode)

  const lightColors = applyDarkMode(colors, false)
  const darkColors = applyDarkMode(colors, true)

  const lightCSS = lightColors
      .map((color, i) => `  --color-${ i + 1 }: ${ color.hex() };`)
      .join('\n')

  const darkCSS = darkColors
      .map((color, i) => `  --color-${ i + 1 }: ${ color.hex() };`)
      .join('\n')

  const cssString = `:root {\n${ lightCSS }\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n${ darkCSS }\n  }\n}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(cssString).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
      <section className="p-4 bg-white/20 rounded-lg shadow-inner">
        <h2 className="text-xl font-semibold mb-2 text-center">💾 Export CSS</h2>
        <pre className="bg-black bg-opacity-50 rounded p-3 text-green-400 overflow-x-auto whitespace-pre-wrap">
        { cssString }
      </pre>
        <button
            onClick={ copyToClipboard }
            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
            aria-label="Copier le CSS dans le presse-papiers"
        >
          { copied ? 'Copié ✅' : 'Copier le CSS' }
        </button>
      </section>
  )
}
