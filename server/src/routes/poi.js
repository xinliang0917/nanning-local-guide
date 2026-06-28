import { Router } from 'express'
import POI from '../models/POI.js'

const router = Router()

// GET /api/pois - list with filters
router.get('/', async (req, res, next) => {
  try {
    const { category, tag, keyword, page = 1, limit = 20, lat, lng } = req.query
    const filter = {}

    if (category) filter.category = category
    if (tag) filter.tags = tag
    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { tags: { $regex: keyword, $options: 'i' } },
      ]
    }

    let query = POI.find(filter)

    // Near sorting
    if (lat && lng) {
      query = POI.aggregate([
        { $match: filter },
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
            distanceField: 'distance',
            spherical: true,
          },
        },
        { $skip: (parseInt(page) - 1) * parseInt(limit) },
        { $limit: parseInt(limit) },
      ])
      const total = await POI.countDocuments(filter)
      return res.json({ total, page: parseInt(page), list: query })
    }

    const total = await POI.countDocuments(filter)
    const list = await query
      .sort({ rating: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))

    res.json({ total, page: parseInt(page), list })
  } catch (err) {
    next(err)
  }
})

// GET /api/pois/:id
router.get('/:id', async (req, res, next) => {
  try {
    const poi = await POI.findById(req.params.id)
    if (!poi) return res.status(404).json({ error: 'POI not found' })
    res.json(poi)
  } catch (err) {
    next(err)
  }
})

export default router
