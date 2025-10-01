import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

import articlesRouter from './routes/articles.js'
import categoriesRouter from './routes/categories.js'
import authRouter from './routes/auth.js'
import profilesRouter from './routes/profiles.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/optum'
const PORT = process.env.PORT || 4000

mongoose.set('strictQuery', true)
mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err)
    process.exit(1)
  })

app.get('/', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/articles', articlesRouter)
app.use('/api/categories', categoriesRouter)
app.use('/api/auth', authRouter)
app.use('/api/profiles', profilesRouter)


