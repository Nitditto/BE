const { default: mongoose } = require("mongoose");
const productSchema = new mongoose.Schema(
  { 
    title: String,
    description: String,
    stock: Number,
    thumbnail: String,
    status: String,
    position: Number,
    price: Number,
    discountPercentage: String
  }
);
const Product = mongoose.model("Product", productSchema,"products")
module.exports=Product