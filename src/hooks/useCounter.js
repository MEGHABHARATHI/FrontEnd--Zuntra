import { useState, useEffect, useRef } from 'react'

export function useCounter(end, duration = 2000, start = 0) {
  const [count, setCount] = useState(start)
  const [isRunning, setIsRunning] = useState(false)
  const ref = useRef(null)

  const startCounter = () => {
    if (isRunning) return
    setIsRunning(true)

    const startTime = Date.now()
    const range = end - start

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(start + range * eased))

      if (progress === 1) {
        clearInterval(timer)
        setCount(end)
      }
    }, 16)

    ref.current = timer
  }

  useEffect(() => {
    return () => {
      if (ref.current) clearInterval(ref.current)
    }
  }, [])

  return { count, startCounter }
}
