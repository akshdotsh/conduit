import mongoose from 'mongoose'

const CommentSchema = new mongoose.Schema(
  {
    body: { type: String, required: true },
    article: { type: mongoose.Schema.Types.ObjectId, ref: 'Article', index: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
)

export default mongoose.model('Comment', CommentSchema)


