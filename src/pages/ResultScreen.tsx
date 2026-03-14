// src/pages/ResultScreen.tsx
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import confetti from 'canvas-confetti'

const ResultScreen: React.FC = () => {
  const navigate = useNavigate()
  const { name, getRoleColor, getRoleGradient } = useUser()
  const confettiTriggered = useRef(false)

  useEffect(() => {
    if (!confettiTriggered.current) {
      confettiTriggered.current = true
      
      // Launch confetti
      const duration = 3 * 1000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } })
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } })
      }, 250)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 200,
          damping: 20
        }}
        className="glass-card p-12 max-w-2xl w-full text-center relative overflow-hidden"
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="relative z-10">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-7xl mb-6"
          >
            🚀✨
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Mission Complete!
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl mb-8 space-y-2"
          >
            <p>Great work Commander <span className={getRoleColor()}>{name}</span>!</p>
            <p className="text-white/80">
              You discovered why Mars has weaker gravity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <div className="glass-card p-6 text-left">
              <h3 className="text-lg font-bold mb-2">🧠 What You Learned:</h3>
              <ul className="space-y-2 text-white/80">
                <li>• Mars gravity is only 37% of Earth's gravity</li>
                <li>• You can jump almost 3x higher on Mars!</li>
                <li>• Different planets = different gravity</li>
              </ul>
            </div>

            <motion.button
              className={`glow-button px-8 py-4 bg-gradient-to-r ${getRoleGradient()} rounded-xl font-bold text-lg w-full`}
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start New Mission
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ResultScreen