import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function SignIn() {
  const { signin } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    setError('')
    signin(email, password).then((res) => {
      if (res.token) nav('/')
      else setError(res.error || 'Failed to sign in')
    })
  }

  return (
    <form onSubmit={submit} className="panel" style={{ maxWidth: 420, margin: '40px auto', display: 'grid', gap: 10 }}>
      <h2>Sign in</h2>
      {error && <div style={{ color: '#ff6b6b' }}>{error}</div>}
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="btn" type="submit">Sign in</button>
    </form>
  )
}


