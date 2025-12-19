import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { router } from './router'

const app = express()
const port = process.env.PORT || 3001

app.use(cors())
app.use(express.json())
app.use(router)

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`)
})
