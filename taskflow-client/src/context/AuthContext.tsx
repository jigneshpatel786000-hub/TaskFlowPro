import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import type { User } from '../types/auth.types'
import { tokenStorage } from '../utils/tokenStorage'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (user: User, token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element => {
  const [user, setUser] = useState<User | null>(() =>
    tokenStorage.getUser<User>()
  )

  const login = useCallback((userData: User, token: string) => {
    tokenStorage.setToken(token)
    tokenStorage.setUser(userData)
    setUser(userData)
  }, [])

   const logout = useCallback(() => {
    tokenStorage.clear()
    setUser(null)
  }, [])

   const value = useMemo(
    () => ({ user, isAuthenticated: !!user, login, logout }),
    [user, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}