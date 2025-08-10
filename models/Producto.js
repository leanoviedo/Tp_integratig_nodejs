const mongoose = require("mongoose");
const productoSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  title: { type: String, required: true },
  ram: { type: String },
  storage: { type: String, required: true },
  battery: { type: String },
  color: { type: String },
  description: { type: String },
  image: { type: String },
  price: { type: Number, required: true },
  alt: { type: String },
  link: { type: String },
});

module.exports = mongoose.model("Producto", productoSchema);
