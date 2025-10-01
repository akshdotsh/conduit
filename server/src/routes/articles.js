import { Router } from 'express'
import Article from '../models/Article.js'
import Comment from '../models/Comment.js'
import { optionalAuth, requireAuth } from '../middleware/auth.js'

const router = Router()

// list articles
router.get('/', optionalAuth, async (req, res) => {
  const { limit = 20, offset = 0, category, tag, q } = req.query
  const filter = {}
  if (category) filter.category = category
  if (tag) filter.tags = tag
  if (q) filter.title = { $regex: q, $options: 'i' }

  const [items, count] = await Promise.all([
    Article.find(filter)
      .populate('category')
      .sort({ createdAt: -1 })
      .skip(Number(offset))
      .limit(Number(limit)),
    Article.countDocuments(filter)
  ])
  res.json({ items, count })
})

// create
router.post('/', requireAuth, async (req, res) => {
  try {
    const article = await Article.create({ ...req.body, author: req.user.id })
    res.status(201).json(article)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

// get by slug
router.get('/:slug', async (req, res) => {
  const article = await Article.findOne({ slug: req.params.slug }).populate('category')
  if (!article) return res.status(404).json({ error: 'Not found' })
  res.json(article)
})

// update
router.put('/:slug', requireAuth, async (req, res) => {
  const a = await Article.findOne({ slug: req.params.slug })
  if (!a) return res.status(404).json({ error: 'Not found' })
  if (String(a.author) !== req.user.id) return res.status(403).json({ error: 'Forbidden' })
  const updated = await Article.findOneAndUpdate({ slug: req.params.slug }, req.body, {
    new: true
  })
  if (!updated) return res.status(404).json({ error: 'Not found' })
  res.json(updated)
})

// delete
router.delete('/:slug', requireAuth, async (req, res) => {
  const a = await Article.findOne({ slug: req.params.slug })
  if (!a) return res.status(404).json({ error: 'Not found' })
  if (String(a.author) !== req.user.id) return res.status(403).json({ error: 'Forbidden' })
  const deleted = await Article.findOneAndDelete({ slug: req.params.slug })
  if (!deleted) return res.status(404).json({ error: 'Not found' })
  res.json({ ok: true })
})

// increment view count
router.post('/:slug/viewed', async (req, res) => {
  const updated = await Article.findOneAndUpdate(
    { slug: req.params.slug },
    { $inc: { viewcount: 1 } },
    { new: true }
  )
  if (!updated) return res.status(404).json({ error: 'Not found' })
  res.json({ viewcount: updated.viewcount })
})

// recommendations based on category, tags, and viewcount
router.get('/:slug/recommendations', async (req, res) => {
  const current = await Article.findOne({ slug: req.params.slug })
  if (!current) return res.status(404).json({ error: 'Not found' })
  const filter = {
    _id: { $ne: current._id },
    $or: [{ category: current.category }, { tags: { $in: current.tags } }]
  }
  const items = await Article.find(filter)
    .sort({ viewcount: -1, createdAt: -1 })
    .limit(5)
  res.json(items)
})

// comments
router.get('/:slug/comments', async (req, res) => {
  const a = await Article.findOne({ slug: req.params.slug })
  if (!a) return res.status(404).json({ error: 'Not found' })
  const comments = await Comment.find({ article: a._id }).populate('author').sort({ createdAt: -1 })
  res.json(comments)
})

router.post('/:slug/comments', requireAuth, async (req, res) => {
  const a = await Article.findOne({ slug: req.params.slug })
  if (!a) return res.status(404).json({ error: 'Not found' })
  const c = await Comment.create({ body: req.body.body, article: a._id, author: req.user.id })
  res.status(201).json(c)
})

router.delete('/:slug/comments/:id', requireAuth, async (req, res) => {
  const c = await Comment.findById(req.params.id)
  if (!c) return res.status(404).json({ error: 'Not found' })
  if (String(c.author) !== req.user.id) return res.status(403).json({ error: 'Forbidden' })
  await c.deleteOne()
  res.json({ ok: true })
})

// favorites
router.post('/:slug/favorite', requireAuth, async (req, res) => {
  const a = await Article.findOne({ slug: req.params.slug })
  if (!a) return res.status(404).json({ error: 'Not found' })
  if (!a.favoritedBy.some((u) => String(u) === req.user.id)) {
    a.favoritedBy.push(req.user.id)
    a.favoritesCount = a.favoritedBy.length
    await a.save()
  }
  res.json({ favoritesCount: a.favoritesCount })
})

router.delete('/:slug/favorite', requireAuth, async (req, res) => {
  const a = await Article.findOne({ slug: req.params.slug })
  if (!a) return res.status(404).json({ error: 'Not found' })
  a.favoritedBy = a.favoritedBy.filter((u) => String(u) !== req.user.id)
  a.favoritesCount = a.favoritedBy.length
  await a.save()
  res.json({ favoritesCount: a.favoritesCount })
})

export default router


