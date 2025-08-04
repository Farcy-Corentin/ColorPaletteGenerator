import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'motion/react'

type AutoGeneratorProps = {
  onGenerate: (locks: boolean[]) => void
  locked: boolean[]
  toggleLock: (index: number) => void
}

export default function AutoGenerator({ onGenerate, locked, toggleLock }: AutoGeneratorProps) {
  const [isRunning, setIsRunning] = useState(false)
  const [intervalDelay, setIntervalDelay] = useState(5)
  const [maxIterations, setMaxIterations] = useState(10)
  const [iterationCount, setIterationCount] = useState(0)
  const [minimized, setMinimized] = useState(false)
  const [progress, setProgress] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
    const dragConstraintsRef = useRef<HTMLDivElement>(null)

  const clearAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timerRef.current) clearInterval(timerRef.current)
    intervalRef.current = null
    timerRef.current = null
  }

  const playSound = () => {
    if (!soundEnabled) return
    const audio = new Audio('https://freesound.org/data/previews/337/337049_3232293-lq.mp3')
    audio.volume = 0.2
    void audio.play()
  }

  const startAuto = () => {
    onGenerate(locked)
    playSound()
    setIterationCount(1)
    let elapsed = 0
    setProgress(0)

    timerRef.current = setInterval(() => {
      elapsed += 0.1
      setProgress((elapsed / intervalDelay) * 100)
    }, 100)

    intervalRef.current = setInterval(() => {
      onGenerate(locked)
      playSound()
      setIterationCount(prev => {
        if (prev + 1 >= maxIterations) {
          setIsRunning(false)
          clearAll()
          return prev + 1
        }
        return prev + 1
      })
      elapsed = 0
      setProgress(0)
    }, intervalDelay * 1000)
  }

  useEffect(() => {
    if (isRunning) {
      clearAll()
      startAuto()
    } else {
      clearAll()
      setProgress(0)
    }
    return () => clearAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, intervalDelay, maxIterations, locked])

  const circleRadius = 10
  const circumference = 2 * Math.PI * circleRadius

  const motionProgress = useMotionValue(0);
  const strokeDashoffset = useTransform(
      motionProgress,
      [0, 100],
      [circumference, 0]
  );

  useEffect(() => {
    motionProgress.set(progress);
  }, [progress, motionProgress]);

  const contentVariants = {
    hidden: {
      opacity: 0,
      scaleY: 0,
      y: -20,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 30,
        duration: 0.3
      }
    },
    visible: {
      opacity: 1,
      scaleY: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 30,
        duration: 0.3
      }
    },
  };

  return (
      <div ref={dragConstraintsRef} className="fixed inset-0 pointer-events-none">
        <motion.div
            className={`fixed z-50 w-[280px]`}
            style={{ right: 20, bottom: 20, top: 'auto', left: 'auto' }}
            drag
            dragConstraints={dragConstraintsRef}
            dragElastic={0.2}
        >
          <div className="bg-white/20 dark:bg-black/30 backdrop-blur-md rounded-xl shadow-xl text-sm text-white overflow-hidden pointer-events-auto">
            <div className="cursor-move flex items-center justify-between px-3 py-2 bg-white/10 border-b border-white/20">
              <span className="text-xs font-medium">🎛 Auto Palette</span>
              <div className="flex items-center gap-2">
                <motion.button
                    onClick={() => setMinimized(!minimized)}
                    className="w-5 h-5 flex items-center justify-center text-xl"
                    animate={{ rotate: minimized ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  {minimized ? '▲' : '▼'}
                </motion.button>
              </div>
            </div>

            <AnimatePresence>
              {!minimized && (
                  <motion.div
                      key="content"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={contentVariants}
                      style={{ originY: 0, overflow: "hidden" }}
                  >
                    <div className="p-3 space-y-2">
                      <div className="flex justify-between items-center relative">
                        <button
                            onClick={() => setIsRunning(r => !r)}
                            className={`${
                                isRunning ? 'bg-red-500' : 'bg-green-500'
                            } text-white text-xs px-3 py-1 rounded relative z-10`}
                        >
                          {isRunning ? 'Stop' : 'Start'}
                        </button>
                        <div className="flex items-center gap-2">
                          {isRunning && (
                              <div className="relative w-5 h-5">
                                <svg className="w-full h-full" viewBox="0 0 24 24">
                                  <circle
                                      cx="12"
                                      cy="12"
                                      r={circleRadius}
                                      fill="none"
                                      stroke="#ffffff40"
                                      strokeWidth="2"
                                  />
                                  <motion.circle
                                      cx="12"
                                      cy="12"
                                      r={circleRadius}
                                      fill="none"
                                      stroke="#4ade80"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      style={{
                                        transform: "rotate(-90deg)",
                                        transformOrigin: "center",
                                        strokeDasharray: circumference,
                                        strokeDashoffset,
                                      }}
                                  />
                                </svg>
                              </div>
                          )}
                          <div className="text-xs opacity-80">
                            {iterationCount} / {maxIterations}
                          </div>
                        </div>
                        <button onClick={() => setSoundEnabled(!soundEnabled)}>
                          {soundEnabled ? '🔊' : '🔇'}
                        </button>
                      </div>

                      <div className="flex justify-between gap-2">
                        <label className="text-xs flex items-center gap-1">
                          ⏱ <input
                            type="number"
                            value={intervalDelay}
                            onChange={(e) => setIntervalDelay(Number(e.target.value))}
                            className="w-12 px-1 py-0.5 rounded text-black text-xs"
                            min={1}
                        />
                          s
                        </label>
                        <label className="text-xs flex items-center gap-1">
                          🔁 <input
                            type="number"
                            value={maxIterations}
                            onChange={(e) => setMaxIterations(Number(e.target.value))}
                            className="w-12 px-1 py-0.5 rounded text-black text-xs"
                            min={1}
                        />
                        </label>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {locked.map((isLocked, i) => (
                            <button
                                key={i}
                                onClick={() => toggleLock(i)}
                                className={`text-xs px-2 py-1 rounded ${
                                    isLocked ? 'bg-yellow-300 text-black' : 'bg-gray-700 text-white'
                                }`}
                            >
                              {isLocked ? '🔒' : '🔓'} {i + 1}
                            </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
  )
}
