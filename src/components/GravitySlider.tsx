// src/components/GravitySlider.tsx
import { motion } from 'framer-motion'

interface GravitySliderProps {
  value: number
  onChange: (value: number) => void
  themeColor: string
}

const GravitySlider: React.FC<GravitySliderProps> = ({ value, onChange, themeColor }) => {
  const planets = [
    { name: 'Earth 🌍', gravity: 9.8 },
    { name: 'Mars 🔴', gravity: 3.7 }
  ]

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-between mb-4">
        {planets.map((planet) => (
          <motion.button
            key={planet.gravity}
            className={`px-6 py-3 rounded-xl font-bold text-lg transition-all ${
              value === planet.gravity
                ? `bg-gradient-to-r ${themeColor} text-white shadow-lg scale-110`
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
            onClick={() => onChange(planet.gravity)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {planet.name}
          </motion.button>
        ))}
      </div>
      
      <div className="relative pt-1">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/60">Lower Gravity</span>
          <span className="text-sm text-white/60">Higher Gravity</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          step="0.1"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #ec4899, #8b5cf6, #3b82f6)`
          }}
        />
        <div className="mt-4 text-center">
          <motion.div
            key={value}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl font-bold"
          >
            {value} m/s²
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default GravitySlider