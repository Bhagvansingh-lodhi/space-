// src/components/Astronaut.tsx
import { motion } from 'framer-motion'

interface AstronautProps {
  isJumping: boolean
  gravity: number
  className?: string
}

const Astronaut: React.FC<AstronautProps> = ({ isJumping, gravity, className = '' }) => {
  const jumpHeight = gravity === 9.8 ? 50 : 150 // Mars jump is 3x higher

  return (
    <motion.div
      className={`text-7xl md:text-8xl cursor-pointer ${className}`}
      animate={isJumping ? {
        y: [0, -jumpHeight, 0],
        rotate: [0, 10, -10, 0],
      } : {}}
      transition={{
        duration: gravity === 9.8 ? 0.8 : 1.5,
        ease: "easeInOut",
        times: [0, 0.4, 0.8, 1]
      }}
      whileHover={{ scale: 1.1 }}
    >
      👨‍🚀
    </motion.div>
  )
}

export default Astronaut