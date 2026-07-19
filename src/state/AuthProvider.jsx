import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './auth-context.js'

const demoBusiness = {
  name: 'Sharma General Store',
  gstNumber: '27ABCDE1234F1Z5',
  address: 'MG Road, Pune, Maharashtra',
  phone: '+91 98765 43210',
  logo: '',
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    const stored = localStorage.getItem('businessos.session')
    return stored ? JSON.parse(stored) : null
  })

  const persistSession = useCallback((nextSession) => {
    setSession(nextSession)
    localStorage.setItem('businessos.session', JSON.stringify(nextSession))
  }, [])

  const login = useCallback(
    ({ email, role }) => {
      persistSession({
        user: {
          name: role === 'owner' ? 'Amit Sharma' : 'Priya Verma',
          email,
          role,
        },
        business: demoBusiness,
      })
    },
    [persistSession],
  )

  const register = useCallback(
    ({ name, email, role }) => {
      persistSession({
        user: { name, email, role },
        business: null,
      })
    },
    [persistSession],
  )

  const updateBusiness = useCallback(
    (business) => {
      persistSession({
        ...session,
        business,
      })
    },
    [persistSession, session],
  )

  const logout = useCallback(() => {
    setSession(null)
    localStorage.removeItem('businessos.session')
  }, [])

  const value = useMemo(
    () => ({
      business: session?.business ?? null,
      isAuthenticated: Boolean(session?.user),
      login,
      logout,
      register,
      updateBusiness,
      user: session?.user ?? null,
    }),
    [login, logout, register, session, updateBusiness],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
