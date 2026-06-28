import { Router } from 'express'
import OpenAI from 'openai'
import POI from '../models/POI.js'

const router = Router()

router.post('/message', async (req, res, next) => {
  try {
    const { message, history = [] } = req.body
    if (!message) return res.status(400).json({ error: 'message required' })

    const apiKey = process.env.OPENAI_API_KEY
    const baseURL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1'

    // Search relevant POIs for RAG
    const keywords = message.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, ' ').split(/\s+/).filter(Boolean)
    const poiFilter = keywords.length > 0
      ? { $or: keywords.map(k => ({ name: { $regex: k, $options: 'i' } })) }
      : {}
    const relevantPOIs = await POI.find(poiFilter).limit(10).lean()

    const systemPrompt = `你是南宁地陪小助手，一个熟悉南宁吃喝玩乐、旅游景点的 AI 助手。
核心原则：
1. 用热情亲切的中文回答，像本地朋友一样推荐
2. 优先使用以下南宁 POI 数据来回答，如数据不足可以补充你的知识
3. 回答可以包含具体店名、地址和推荐理由
4. 不知道的内容不要编造

以下是与用户问题相关的南宁本地数据：
${JSON.stringify(relevantPOIs, null, 2)}`

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-10),
      { role: 'user', content: message },
    ]

    if (apiKey) {
      const client = new OpenAI({ apiKey, baseURL })
      const stream = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages,
        stream: true,
      })
      res.setHeader('Content-Type', 'text/event-stream')
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('Connection', 'keep-alive')
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || ''
        if (content) res.write(`data: ${JSON.stringify({ content })}\n\n`)
      }
      res.write('data: [DONE]\n\n')
      res.end()
    } else {
      // No API key - return mock response with relevant POIs
      const names = relevantPOIs.map(p => p.name).slice(0, 5)
      const reply = `关于"${message}"，我找到以下相关信息：\n\n${names.length ? names.map((n, i) => `${i + 1}. ${n}`).join('\n') : '暂时没有找到相关数据，请换个关键词试试。'}\n\n更多南宁好吃好玩的，欢迎继续问我！`
      res.json({ reply })
    }
  } catch (err) {
    next(err)
  }
})

export default router
