// src/components/FavoritesManager.tsx
import { type FC, useState, useEffect } from 'react'
import chroma from 'chroma-js'

interface FavoritesManagerProps {
  palette: string[]
}

type SavedPalette = {
  id: string
  colors: string[]
}

const STORAGE_KEY = 'color_palette_favorites'

export const FavoritesManager: FC<FavoritesManagerProps> = ({ palette }) => {
  const [favorites, setFavorites] = useState<SavedPalette[]>([])

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  const savePalette = () => {
    const id = Date.now().toString()
    const newFavorite: SavedPalette = { id, colors: palette }
    const updated = [...favorites, newFavorite]
    setFavorites(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const loadPalette = (colors: string[]) => {
    // Custom event pour remonter les couleurs chargées (à gérer dans App.tsx)
    const event = new CustomEvent('loadPalette', { detail: colors })
    window.dispatchEvent(event)
  }

  const deletePalette = (id: string) => {
    const updated = favorites.filter(fav => fav.id !== id)
    setFavorites(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  return (
      <section className="mb-6 p-4 bg-white/20 rounded-lg shadow-inner">
        <h2 className="text-xl font-semibold mb-3 text-center">❤️ Favoris</h2>
        <button
            onClick={savePalette}
            className="mb-4 w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded transition"
            aria-label="Sauvegarder la palette actuelle dans les favoris"
        >
          Sauvegarder la palette
        </button>
        {favorites.length === 0 && <p className="text-center text-gray-300">Aucun favori sauvegardé</p>}
        <ul className="flex flex-wrap gap-3 justify-center">
          {favorites.map(({ id, colors }) => (
              <li
                  key={id}
                  className="border border-white/40 rounded cursor-pointer shadow-md"
                  onClick={() => loadPalette(colors)}
                  title="Cliquer pour charger cette palette"
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      loadPalette(colors)
                    }
                  }}
              >
                <div className="flex space-x-1 rounded overflow-hidden">
                  {colors.map((c, i) => (
                      <div
                          key={i}
                          style={{ backgroundColor: c }}
                          className="w-6 h-6"
                          aria-label={`Couleur ${chroma(c).hex()}`}
                      />
                  ))}
                </div>
                <button
                    onClick={e => {
                      e.stopPropagation()
                      deletePalette(id)
                    }}
                    className="text-red-500 hover:text-red-700 text-xs w-full"
                    aria-label="Supprimer cette palette des favoris"
                >
                  Supprimer
                </button>
              </li>
          ))}
        </ul>
      </section>
  )
}
