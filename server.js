import express from 'express'
import http from 'node:http'
import routes from './routes.js' // 👈 add `.js` when using ESM
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const server = http.createServer(app)

app.use(express.json())
app.use(routes)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`)
})
