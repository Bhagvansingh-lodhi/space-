// src/pages/RoleSelector.tsx
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const roles = [
  {
    id: 'engineer',
    title: 'Engineer',
    icon: '🔧',
    description: 'Build and fix things on Mars!',
    color: 'from-orange-500 to-red-500',
    textColor: 'text-orange-400'
  },
  {
    id: 'scientist',
    title: 'Scientist',
    icon: '🔬',
    description: 'Study Mars and make discoveries!',
    color: 'from-blue-500 to-cyan-500',
    textColor: 'text-blue-400'
  },
  {
    id: 'pilot',
    title: 'Pilot',
    icon: '👨‍✈️',
    description: 'Fly spaceships and explore!',
    color: 'from-purple-500 to-pink-500',
    textColor: 'text-purple-400'
  }
]

const RoleSelector: React.FC = () => {
  const navigate = useNavigate()
  const { setRole } = useUser()

  const handleRoleSelect = (roleId: string) => {
    setRole(roleId as any)
    navigate('/mars')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-4xl w-full">
        <motion.h2
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Choose Your Role
        </motion.h2>
        
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-center text-white/70 mb-12"
        >
          Every role is important for the Mars mission!
        </motion.p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer"
              onClick={() => handleRoleSelect(role.id)}
            >
              <div className={`glass-card p-8 text-center h-full hover:border-${role.textColor} transition-all`}>
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-6xl mb-4"
                >
                  {role.icon}
                </motion.div>
                
                <h3 className={`text-2xl font-bold mb-2 ${role.textColor}`}>
                  {role.title}
                </h3>
                
                <p className="text-white/70">
                  {role.description}
                </p>
                
                <motion.div
                  className={`mt-6 h-1 bg-gradient-to-r ${role.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default RoleSelector