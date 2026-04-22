const express = require('express')
const app = express()
const PORT = 3000

app.use(express.json())

let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },

  
]

app.get('/products', (req, res) => {
  res.json(products)
})

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id))
  if (!product) return res.status(404).send("Product not found")
  res.json(product)
})

app.post('/products', (req, res) => {
  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name: req.body.name,
    price: req.body.price
  }
  products.push(newProduct)
  res.status(201).json(newProduct)
})

app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id))
  if (!product) return res.status(404).send("Product not found")

  product.name = req.body.name
  product.price = req.body.price

  res.json(product)
})

app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).send("Product not found")

  const deleted = products.splice(index, 1)
  res.json(deleted)
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})