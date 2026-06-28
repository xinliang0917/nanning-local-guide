import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'
import mongoose from 'mongoose'
import POI from '../models/POI.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.resolve(__dirname, '../../data')

async function importData() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nanning-guide')
  console.log('Connected to MongoDB')

  for (const cat of ['food', 'attraction', 'shopping', 'event']) {
    const filePath = path.join(dataDir, `poi_${cat}.json`)
    if (!fs.existsSync(filePath)) {
      console.log(`  Skip: ${filePath} not found`)
      continue
    }
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
    const pois = raw.list || []
    let count = 0
    for (const p of pois) {
      await POI.findOneAndUpdate(
        { poiId: p.id },
        {
          poiId: p.id,
          name: p.name,
          category: cat,
          subCategory: p.sub_category || '',
          location: p.location || { type: 'Point', coordinates: [0, 0] },
          address: p.address || '',
          phone: p.phone || '',
          tags: p.tags || [],
          rating: p.rating || 0,
          priceLevel: p.price_level || '',
          businessHours: p.business_hours || '',
          images: p.images || [],
          description: p.description || '',
          recommendReason: p.recommend_reason || '',
        },
        { upsert: true }
      )
      count++
    }
    console.log(`  ${cat}: ${count} POIs imported`)
  }

  await mongoose.disconnect()
  console.log('Import complete')
}

importData().catch(err => { console.error(err); process.exit(1) })
