import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { v4 as uuid } from 'uuid'
import type { EmployerProfile, UserProfile, UserRole } from '../utils/types'

type AuthUser = UserProfile | EmployerProfile | null

interface AuthContextValue {
  user: AuthUser
  login: (role: UserRole, email: string, name: string, extra?: { company?: string }) => void
  register: (role: UserRole, email: string, name: string, extra?: { company?: string }) => void
  logout: () => void
  updateSkills: (skills: string[]) => void
  updateCv: (fileName: string) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const STORAGE_KEY = 'jp_auth_user'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser>(null)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setUser(JSON.parse(raw))
  }, [])

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  const loginOrRegister = (role: UserRole, email: string, name: string, extra?: { company?: string }) => {
    if (role === 'seeker') {
      const profile: UserProfile = { id: uuid(), role: 'seeker', name, email, skills: [], appliedJobIds: [] }
      setUser(profile)
    } else {
      const profile: EmployerProfile = { id: uuid(), role: 'employer', name, email, company: extra?.company || 'My Company', postedJobIds: [] }
      setUser(profile)
    }
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login: (role, email, name, extra) => loginOrRegister(role, email, name, extra),
      register: (role, email, name, extra) => loginOrRegister(role, email, name, extra),
      logout: () => setUser(null),
      updateSkills: (skills: string[]) => {
        setUser((prev) => (prev && prev.role === 'seeker' ? { ...prev, skills } : prev))
      },
      updateCv: (fileName: string) => {
        setUser((prev) => (prev && prev.role === 'seeker' ? { ...prev, cvFileName: fileName } : prev))
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}


