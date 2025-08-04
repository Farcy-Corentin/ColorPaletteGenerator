import type { Color } from 'chroma-js'

type PaletteHistoryProps = {
  history: Color[][]
  currentIndex: number
  goTo: (index: number) => void
}

export default function PaletteHistory({ history, currentIndex, goTo }: PaletteHistoryProps) {
  return (
      <div className="mb-6 text-center">
        <h2 className="text-xl font-semibold mb-2">Historique des palettes</h2>
        <div className="flex justify-center gap-3 flex-wrap">
          {history.map((palette, index) => (
              <div
                  key={index}
                  className={`w-24 h-12 rounded-lg border-2 cursor-pointer ${
                      index === currentIndex ? 'border-yellow-400' : 'border-transparent'
                  }`}
                  onClick={() => goTo(index)}
                  title={`Palette #${index + 1}`}
                  style={{ backgroundImage: `linear-gradient(to right, ${palette.map(c => c.hex()).join(', ')})` }}
              ></div>
          ))}
        </div>
      </div>
  )
}
