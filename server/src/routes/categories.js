import { Router } from 'express'
import Category from '../models/Category.js'

const router = Router()

router.get('/', async (_req, res) => {
  const items = await Category.find().sort({ name: 1 })
  res.json(items)
})

router.post('/', async (req, res) => {
  try {
    const doc = await Category.create(req.body)
    res.status(201).json(doc)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

export default router


