// src/components/PreviewUI.tsx
// src/components/PreviewUI.tsx
import type { FC } from 'react'
import chroma from 'chroma-js'

interface PreviewUIProps {
  colors: string[]
}

export const PreviewUI: FC<PreviewUIProps> = ({ colors }) => {
  // Par défaut, on choisit la couleur 0 pour background, 1 pour bouton, 2 pour texte etc.
  const bg = colors[0] || '#fff'
  const btn = colors[1] || '#007bff'
  const text = colors[2] || '#000'

  const btnTextColor = chroma(btn).luminance() > 0.5 ? '#000' : '#fff'
  const textColor = chroma(text).luminance() > 0.5 ? '#000' : '#fff'

  return (
      <section className="mb-6 p-6 rounded-lg shadow-inner bg-white/20">
        <h2 className="text-xl font-semibold mb-4 text-center">👁️ Aperçu rapide</h2>
        <div style={{ backgroundColor: bg }} className="p-6 rounded">
          <button
              style={{ backgroundColor: btn, color: btnTextColor }}
              className="px-6 py-2 rounded font-semibold shadow-md hover:opacity-90 transition"
          >
            Bouton
          </button>
          <p style={{ color: textColor }} className="mt-4 text-lg font-medium">
            Voici un aperçu du texte avec la palette sélectionnée.
          </p>
        </div>
      </section>
  )
}
