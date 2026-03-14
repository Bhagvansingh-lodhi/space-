// src/pages/HookScreen.tsx
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const HookScreen: React.FC = () => {
  const [inputName, setInputName] = useState('')
  const navigate = useNavigate()
  const { setName } = useUser()

  const handleStart = () => {
    if (inputName.trim()) {
      setName(inputName.trim())
      navigate('/role')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-8 md:p-12 max-w-md w-full text-center relative overflow-hidden"
      >
        {/* Animated glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="relative z-10">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-7xl mb-6"
          >
            🚀
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Welcome Space Explorer
          </h1>
          
          <p className="text-lg text-white/80 mb-8">
            Today you will travel to Mars and discover why astronauts can jump higher there.
          </p>
          
          <input
            type="text"
            placeholder="Enter your name, explorer!"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            className="w-full px-6 py-3 mb-6 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-purple-400 transition-all"
            onKeyPress={(e) => e.key === 'Enter' && handleStart()}
          />
          
          <motion.button
            className={`glow-button w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-lg ${
              !inputName.trim() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={handleStart}
            disabled={!inputName.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Mission
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default HookScreen