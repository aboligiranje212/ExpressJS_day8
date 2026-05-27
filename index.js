const express = require('express')
const app = express()

app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))

app.set('view engine', 'ejs')

app.get('/', (req, res) => {
  res.render('home')
})

app.get('/about', (req, res) => {
  res.render('about')
})

app.post('/saveform', (req, res) => {
  console.log(req.body)

  res.render('userdata', {
    data: req.body
  })
})

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`)
})