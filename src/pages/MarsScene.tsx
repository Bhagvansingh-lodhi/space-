// src/pages/MarsScene.tsx
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import MarsPlanet from '../three/MarsPlanet'

const MarsScene: React.FC = () => {
  const navigate = useNavigate()
  const { name, getRoleColor } = useUser()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-screen relative"
    >
      {/* 3D Canvas */}
      <Canvas className="absolute inset-0">
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <MarsPlanet />
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="container mx-auto px-4 h-full flex flex-col items-center justify-between py-12">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6 pointer-events-auto"
          >
            <h1 className="text-2xl md:text-3xl font-bold">
              Welcome to Mars,{' '}
              <span className={getRoleColor()}>Commander {name}</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="pointer-events-auto"
          >
            <motion.button
              className="glow-button px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-lg"
              onClick={() => navigate('/simulator')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Study Mars Gravity
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default MarsScene