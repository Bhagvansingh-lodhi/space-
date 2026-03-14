// src/App.tsx
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { UserProvider } from './context/UserContext'
import HookScreen from './pages/HookScreen'
import RoleSelector from './pages/RoleSelector'
import MarsScene from './pages/MarsScene'
import GravitySimulator from './pages/GravitySimulator'
import MarsGame from './pages/MarsGame'
import ResultScreen from './pages/ResultScreen'
import StarBackground from './components/StarBackground'

function App() {
  const location = useLocation()

  return (
    <UserProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
        <StarBackground />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HookScreen />} />
            <Route path="/role" element={<RoleSelector />} />
            <Route path="/mars" element={<MarsScene />} />
            <Route path="/simulator" element={<GravitySimulator />} />
            <Route path="/game" element={<MarsGame />} />
            <Route path="/complete" element={<ResultScreen />} />
          </Routes>
        </AnimatePresence>
      </div>
    </UserProvider>
  )
}

export default App