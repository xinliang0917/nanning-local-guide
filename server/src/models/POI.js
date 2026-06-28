import mongoose from 'mongoose'

const poiSchema = new mongoose.Schema({
  poiId: { type: String, unique: true },
  name: { type: String, required: true, index: true },
  category: { type: String, required: true, index: true },
  subCategory: String,
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
  },
  address: String,
  phone: String,
  tags: [String],
  rating: { type: Number, default: 0 },
  priceLevel: String,
  businessHours: String,
  images: [String],
  description: String,
  recommendReason: String,
}, { timestamps: true })

poiSchema.index({ location: '2dsphere' })
poiSchema.index({ name: 'text', tags: 'text' })

export default mongoose.model('POI', poiSchema)
