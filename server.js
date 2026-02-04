import express from 'express'

const app = express()
const port = 3333

app.use(express.json())

app.get('/', (request, response) => {
  return response.json({
    message: 'Luiza Gonçalves'
  })
})

app.listen(port, () => {
  console.log(`Server started on port http://localhost:${port}`)
})