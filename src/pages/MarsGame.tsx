// src/pages/MarsGame.tsx
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

interface Item {
  id: string
  name: string
  emoji: string
  correct: boolean
}

const items: Item[] = [
  { id: 'oxygen', name: 'Oxygen Tank', emoji: '🫧', correct: true },
  { id: 'helmet', name: 'Space Helmet', emoji: '🪖', correct: true },
  { id: 'suit', name: 'Thermal Suit', emoji: '🧥', correct: true },
  { id: 'pizza', name: 'Pizza', emoji: '🍕', correct: false },
  { id: 'umbrella', name: 'Umbrella', emoji: '☂️', correct: false },
  { id: 'sunglasses', name: 'Sunglasses', emoji: '🕶️', correct: false },
]

const MarsGame: React.FC = () => {
  const [availableItems, setAvailableItems] = useState<Item[]>(items)
  const [packedItems, setPackedItems] = useState<Item[]>([])
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)
  const navigate = useNavigate()
  const { getRoleGradient } = useUser()

  const handleItemClick = (item: Item) => {
    if (item.correct) {
      setPackedItems([...packedItems, item])
      setAvailableItems(availableItems.filter(i => i.id !== item.id))
      setMessage({ text: 'Great choice! That will help on Mars! ✅', type: 'success' })
    } else {
      setMessage({ text: `Oops! ${item.name} won't help you survive on Mars 😅`, type: 'error' })
    }

    // Clear message after 2 seconds
    setTimeout(() => setMessage(null), 2000)
  }

  const allCorrectPacked = items.filter(i => i.correct).length === packedItems.length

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
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Pack Your Mars Survival Kit 🎒
          </h1>
          
          <p className="text-center text-white/70 mb-8">
            Choose the right items for your Mars mission!
          </p>

          {/* Message popup */}
          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`mb-6 p-4 rounded-xl text-center font-bold ${
                  message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}
              >
                {message.text}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Available items */}
            <div>
              <h2 className="text-xl font-bold mb-4 text-white/80">Available Items</h2>
              <div className="grid grid-cols-2 gap-4">
                {availableItems.map((item) => (
                  <motion.div
                    key={item.id}
                    className="glass-card p-4 cursor-pointer hover:scale-105 transition-all"
                    onClick={() => handleItemClick(item)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-4xl mb-2">{item.emoji}</div>
                    <div className="font-bold">{item.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Packed items (backpack) */}
            <div>
              <h2 className="text-xl font-bold mb-4 text-white/80">Your Backpack 🎒</h2>
              <div className="glass-card p-6 min-h-[200px]">
                {packedItems.length === 0 ? (
                  <p className="text-white/50 text-center">Click items to pack them!</p>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    {packedItems.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="bg-green-500/20 p-3 rounded-xl text-center"
                      >
                        <div className="text-3xl mb-1">{item.emoji}</div>
                        <div className="text-sm font-bold">{item.name}</div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {allCorrectPacked && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mt-8"
            >
              <motion.button
                className={`px-8 py-4 bg-gradient-to-r ${getRoleGradient()} rounded-xl font-bold text-lg`}
                onClick={() => navigate('/complete')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Complete Mission! 🚀
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default MarsGame