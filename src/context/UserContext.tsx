// src/context/UserContext.tsx
import React, { createContext, useContext, useState } from 'react'
import type { ReactNode } from "react";
type Role = 'engineer' | 'scientist' | 'pilot' | null

interface UserContextType {
  name: string
  role: Role
  setName: (name: string) => void
  setRole: (role: Role) => void
  getRoleColor: () => string
  getRoleGradient: () => string
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [name, setName] = useState<string>('')
  const [role, setRole] = useState<Role>(null)

  const getRoleColor = (): string => {
    switch (role) {
      case 'engineer': return 'text-orange-400'
      case 'scientist': return 'text-blue-400'
      case 'pilot': return 'text-purple-400'
      default: return 'text-white'
    }
  }

  const getRoleGradient = (): string => {
    switch (role) {
      case 'engineer': return 'from-orange-500 to-red-500'
      case 'scientist': return 'from-blue-500 to-cyan-500'
      case 'pilot': return 'from-purple-500 to-pink-500'
      default: return 'from-purple-500 to-indigo-500'
    }
  }

  return (
    <UserContext.Provider value={{ name, role, setName, setRole, getRoleColor, getRoleGradient }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}