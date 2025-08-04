import type { Color } from 'chroma-js'

export default function PalettePreview({colors}: { colors: Color[] }) {

  return (
      <div className="flex gap-2 mb-6 justify-center">
        { colors.map((c, i) => (
            <div
                key={ i }
                className="w-10 h-10 rounded-full border border-white shadow"
                style={ {backgroundColor: c.hex()} }
                title={ c.hex() }
            ></div>
        )) }
      </div>
  )
}
