import type { FC, ChangeEvent } from 'react'

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
}

export const ColorPicker: FC<ColorPickerProps> = ({ value, onChange }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  return (
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <span className="text-white font-semibold">Couleur de base :</span>
        <input
            type="color"
            value={value}
            onChange={handleChange}
            className="w-10 h-10 rounded-lg border-2 border-white shadow-sm cursor-pointer"
            aria-label="Sélecteur de couleur de base"
        />
      </label>
  )
}
