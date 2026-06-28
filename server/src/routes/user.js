import { Router } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'nanning_guide_jwt_secret_2026'

router.post('/login', async (req, res, next) => {
  try {
    const { openid, nickname, avatar } = req.body
    if (!openid) return res.status(400).json({ error: 'openid required' })
    let user = await User.findOne({ openid })
    if (!user) {
      user = await User.create({ openid, nickname, avatar })
    } else {
      if (nickname) user.nickname = nickname
      if (avatar) user.avatar = avatar
      await user.save()
    }
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' })
    res.json({ token, user: { id: user._id, nickname: user.nickname, avatar: user.avatar } })
  } catch (err) {
    next(err)
  }
})

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).populate('favorites').populate('history.poi')
    res.json(user)
  } catch (err) {
    next(err)
  }
})

router.post('/me/favorites', authMiddleware, async (req, res, next) => {
  try {
    const { poiId } = req.body
    const user = await User.findById(req.userId)
    if (!user.favorites.includes(poiId)) user.favorites.push(poiId)
    await user.save()
    res.json({ favorites: user.favorites })
  } catch (err) {
    next(err)
  }
})

router.delete('/me/favorites/:poiId', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    user.favorites = user.favorites.filter(f => f.toString() !== req.params.poiId)
    await user.save()
    res.json({ favorites: user.favorites })
  } catch (err) {
    next(err)
  }
})

router.post('/me/history', authMiddleware, async (req, res, next) => {
  try {
    const { poiId } = req.body
    const user = await User.findById(req.userId)
    user.history = user.history.filter(h => h.poi.toString() !== poiId)
    user.history.unshift({ poi: poiId, visitedAt: new Date() })
    if (user.history.length > 100) user.history = user.history.slice(0, 100)
    await user.save()
    res.json({ history: user.history })
  } catch (err) {
    next(err)
  }
})

export default router
