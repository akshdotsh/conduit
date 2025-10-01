import { Router } from 'express'
import User from '../models/User.js'
import Article from '../models/Article.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

router.post('/:username/follow', requireAuth, async (req, res) => {
  const target = await User.findOne({ username: req.params.username })
  if (!target) return res.status(404).json({ error: 'Not found' })
  const me = await User.findById(req.user.id)
  if (!me.following.some((id) => String(id) === String(target._id))) {
    me.following.push(target._id)
    await me.save()
  }
  res.json({ following: true })
})

router.delete('/:username/follow', requireAuth, async (req, res) => {
  const target = await User.findOne({ username: req.params.username })
  if (!target) return res.status(404).json({ error: 'Not found' })
  const me = await User.findById(req.user.id)
  me.following = me.following.filter((id) => String(id) !== String(target._id))
  await me.save()
  res.json({ following: false })
})

router.get('/feed', requireAuth, async (req, res) => {
  const me = await User.findById(req.user.id)
  const items = await Article.find({ author: { $in: me.following } })
    .populate('category author')
    .sort({ createdAt: -1 })
    .limit(20)
  res.json(items)
})

export default router


