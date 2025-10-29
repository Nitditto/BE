const express = require('express')
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/product_test');


const Product = mongoose.model('Product', { 
  title: String,
  title: String, 
  thumbnail: String
  
}); 

const app = express()
const port = 3000


app.set('views', './views')
app.set('view engine', 'pug')
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.render('index', { title: 'Hey', message: 'Hello there!' })
})
app.get('/products', async (req, res) => {
  const products = await Product.find({});
  console.log(products)
  res.render("product",{
    titlePage: "Trang sanpham", 
  })
  res.send("<h1>bucuanhdi</h1>")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
