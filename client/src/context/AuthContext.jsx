import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(null)
  const isAuthenticated = !!token

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + token } })
        .then((r) => (r.ok ? r.json() : null))
        .then((u) => u && setUser(u))
        .catch(() => {})
    } else {
      localStorage.removeItem('token')
      setUser(null)
    }
  }, [token])

  function signin(email, password) {
    return fetch('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
      .then((r) => r.json())
      .then((res) => {
        if (res.token) setToken(res.token)
        return res
      })
  }

  function signup(username, email, password) {
    return fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    })
      .then((r) => r.json())
      .then((res) => {
        if (res.token) setToken(res.token)
        return res
      })
  }

  function signout() {
    setToken('')
  }

  const value = useMemo(() => ({ token, user, isAuthenticated, signin, signup, signout }), [token, user, isAuthenticated])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}


