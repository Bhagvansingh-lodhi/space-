// src/pages/GravitySimulator.tsx
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import Astronaut from '../components/Astronaut'
import GravitySlider from '../components/GravitySlider'

const GravitySimulator: React.FC = () => {
  const [gravity, setGravity] = useState(9.8)
  const [isJumping, setIsJumping] = useState(false)
  const navigate = useNavigate()
  const { name, getRoleGradient, getRoleColor } = useUser()

  const handleJump = () => {
    setIsJumping(true)
    setTimeout(() => setIsJumping(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="glass-card p-8 md:p-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Gravity Simulator
          </h1>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Astronaut */}
            <div className="text-center">
              <Astronaut 
                isJumping={isJumping} 
                gravity={gravity}
                className="mb-4"
              />
              
              <motion.button
                className={`px-8 py-4 bg-gradient-to-r ${getRoleGradient()} rounded-xl font-bold text-lg mb-4`}
                onClick={handleJump}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={isJumping}
              >
                Make Astronaut Jump!
              </motion.button>

              {gravity === 3.7 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`text-xl font-bold ${getRoleColor()}`}
                >
                  {name}, you can jump almost 3 times higher on Mars!
                </motion.div>
              )}
            </div>

            {/* Right side - Controls */}
            <div>
              <GravitySlider 
                value={gravity}
                onChange={setGravity}
                themeColor={getRoleGradient()}
              />

              <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                <div className="glass-card p-4">
                  <div className="text-sm text-white/60">Earth</div>
                  <div className="text-2xl font-bold">9.8 m/s²</div>
                </div>
                <div className="glass-card p-4">
                  <div className="text-sm text-white/60">Mars</div>
                  <div className="text-2xl font-bold">3.7 m/s²</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-8"
          >
            <motion.button
              className="px-8 py-4 bg-white/10 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
              onClick={() => navigate('/game')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next Mission →
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default GravitySimulator