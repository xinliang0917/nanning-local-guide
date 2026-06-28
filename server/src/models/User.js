import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  openid: { type: String, unique: true, sparse: true },
  nickname: String,
  avatar: String,
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'POI' }],
  history: [{
    poi: { type: mongoose.Schema.Types.ObjectId, ref: 'POI' },
    visitedAt: { type: Date, default: Date.now },
  }],
}, { timestamps: true })

export default mongoose.model('User', userSchema)
