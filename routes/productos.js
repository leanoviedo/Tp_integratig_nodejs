const express = require("express");
const router = express.Router();
const Producto = require("../models/Producto");

router.post("/", async (req, res) => {
  try {
    const nuevoProducto = new Producto(req.body);
    await nuevoProducto.save();
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const {
      id,
      brand,
      title,
      ram,
      storage,
      battery,
      color,
      minPrice,
      maxPrice,
    } = req.query;
    if (id) {
      const producto = await Producto.findById(id);
      if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
      }
      return res.json([producto]);
    }
    // Filtros dinámicos
    const filtro = {};

    if (brand) filtro.brand = brand;
    if (title) filtro.title = title;
    if (ram) filtro.ram = ram;
    if (storage) filtro.storage = storage;
    if (battery) filtro.battery = battery;
    if (color) filtro.color = color;

    if (minPrice || maxPrice) {
      filtro.price = {};
      if (minPrice) filtro.price.$gte = Number(minPrice);
      if (maxPrice) filtro.price.$lte = Number(maxPrice);
    }

    const productos = await Producto.find(filtro);
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener producto por ID (ruta individual)
router.get("/:id", async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto)
      return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar producto por ID
router.put("/:id", async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!producto)
      return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar producto por ID
router.delete("/:id", async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id);
    if (!producto)
      return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ mensaje: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
