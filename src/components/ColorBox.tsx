import { useState } from 'react'
import type { FC } from 'react'
import { motion } from 'motion/react'
import chroma from 'chroma-js'

type FormatType = 'hex' | 'rgb' | 'hsl'

interface ColorBoxProps {
  color: string
  locked: boolean
  onToggleLock: () => void
  format: FormatType
}

export const ColorBox: FC<ColorBoxProps> = ({ color, locked, onToggleLock, format }) => {
  const [copied, setCopied] = useState(false)

  const displayColor: string = (() => {
    switch (format) {
      case 'rgb':
        return chroma(color).css()
      case 'hsl':
        return chroma(color).css('hsl')
      default:
        return chroma(color).hex()
    }
  })()

  const textColor: string = chroma(color).luminance() > 0.5 ? 'text-black' : 'text-white'

  const playSound = () => {
    const audio = new Audio('https://freesound.org/data/previews/337/337049_3232293-lq.mp3')
    audio.volume = 0.2
    void audio.play()
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayColor)
      setCopied(true)
      playSound()
      setTimeout(() => setCopied(false), 1200)
    } catch (err) {
      console.error('Erreur de copie', err)
    }
  }

  return (
      <motion.div
          layout
          className={`relative h-40 ${textColor} flex items-center justify-center cursor-pointer font-bold select-none transition-all duration-300 rounded-xl shadow-lg border border-white/20 backdrop-blur-lg`}
          style={{ backgroundColor: color }}
          onClick={handleCopy}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Cliquez pour copier la couleur"
          role="button"
          aria-label={`Couleur ${displayColor}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              void handleCopy()
            }
          }}
      >
        <div className="text-lg font-semibold select-text">{displayColor}</div>

        {copied && (
            <div className="absolute bottom-2 text-sm bg-black/70 text-white px-2 py-1 rounded animate-fade-in-out">
              Copié ✅
            </div>
        )}

        <button
            onClick={(e) => {
              e.stopPropagation()
              onToggleLock()
            }}
            className="absolute top-2 right-2 text-xl focus:outline-none"
            aria-label={locked ? 'Couleur verrouillée' : 'Couleur déverrouillée'}
        >
          {locked ? '🔒' : '🔓'}
        </button>
      </motion.div>
  )
}
