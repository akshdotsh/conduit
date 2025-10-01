import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Category from './models/Category.js'
import Article from './models/Article.js'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/optum'

async function run() {
  await mongoose.connect(MONGO_URI)
  await Category.deleteMany({})
  await Article.deleteMany({})

  const categories = await Category.insertMany([
    { name: 'Travel', description: 'Trips and guides' },
    { name: 'Animals', description: 'Wildlife and pets' },
    { name: 'Tech', description: 'Technology news' }
  ])

  const [travel, animals, tech] = categories

  await Article.insertMany([
    {
      title: 'Discover the Alps',
      body: 'Alps travel guide',
      tags: ['mountains', 'hiking'],
      category: travel._id
    },
    {
      title: 'Caring for Cats',
      body: 'Tips for happy cats',
      tags: ['pets', 'cats'],
      category: animals._id
    },
    {
      title: 'JavaScript Trends 2025',
      body: 'What is new in JS',
      tags: ['javascript', 'web'],
      category: tech._id
    }
  ])

  console.log('Seed complete')
  await mongoose.disconnect()
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})


