import { Router } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret'

function sign(user) {
  return jwt.sign({ id: user._id, username: user.username, email: user.email }, JWT_SECRET, {
    expiresIn: '7d'
  })
}

router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body
    const passwordHash = await User.hashPassword(password)
    const user = await User.create({ username, email, passwordHash })
    const token = sign(user)
    res.status(201).json({ token, user: { id: user._id, username, email } })
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

router.post('/signin', async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })
  const ok = await user.verifyPassword(password)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  const token = sign(user)
  res.json({ token, user: { id: user._id, username: user.username, email } })
})

router.get('/me', async (req, res) => {
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token) return res.status(401).json({ error: 'Missing token' })
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (!user) return res.status(401).json({ error: 'Invalid token' })
    res.json({ id: user._id, username: user.username, email: user.email })
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export default router


