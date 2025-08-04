import { useState } from 'react'
import type { HistoryEntry } from '../types/types.ts'

export function usePaletteHistory(initial: HistoryEntry) {
  const [history, setHistory] = useState<HistoryEntry[]>([initial])
  const [currentIndex, setCurrentIndex] = useState(0)

  const add = (entry: HistoryEntry) => {
    setHistory(prev => {
      const updated = [...prev, entry]
      setCurrentIndex(updated.length - 1)
      return updated
    })
  }

  const goTo = (index: number) => {
    if (index < 0 || index >= history.length) return
    setCurrentIndex(index)
  }

  return {
    history,
    currentIndex,
    add,
    goTo,
    setHistory,
    setCurrentIndex
  }
}