import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function SignUp() {
  const { signup } = useAuth()
  const nav = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    setError('')
    signup(username, email, password).then((res) => {
      if (res.token) nav('/')
      else setError(res.error || 'Failed to sign up')
    })
  }

  return (
    <form onSubmit={submit} className="panel" style={{ maxWidth: 420, margin: '40px auto', display: 'grid', gap: 10 }}>
      <h2>Sign up</h2>
      {error && <div style={{ color: '#ff6b6b' }}>{error}</div>}
      <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="btn" type="submit">Sign up</button>
    </form>
  )
}


