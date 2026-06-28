import { Router } from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const routesFile = path.resolve(__dirname, "../../data/routes.json")

const router = Router()

router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync(routesFile, "utf-8"))
  res.json(data.list || [])
})

router.get("/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(routesFile, "utf-8"))
  const route = (data.list || []).find(r => r.id === req.params.id)
  if (!route) return res.status(404).json({ error: "Route not found" })
  res.json(route)
})

export default router
