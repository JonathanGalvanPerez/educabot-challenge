import { metricServiceFactory } from './services/metrics/metrics';
import express from 'express'
import cors from 'cors'
import BooksProvider from './repositories/mocks/booksProvider.ts'
import MetricsHandler from './handlers/metrics/metrics.ts'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

const booksProvider = BooksProvider()
const metricService = metricServiceFactory(booksProvider)
const metricsHandler = MetricsHandler(metricService)
app.get('/', metricsHandler.get)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export { app }
