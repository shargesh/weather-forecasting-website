
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import weatherRoutes from './routes/weatherRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to SkyWatch India API',
    status: 'Backend is running'
  })
})

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SkyWatch India backend is healthy'
  })
})

app.use('/api/weather', weatherRoutes)

app.listen(PORT, () => {
  console.log(`SkyWatch India server running at http://localhost:${PORT}`)
})
