const Product = require('../models/product');

// CREATE Product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;   // ✅ ambil stock juga
    const product = await Product.create({ name, price, stock });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ All Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ Product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Product tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Product
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;   // ✅ ambil stock juga
    const product = await Product.findByPk(req.params.id);
    if (product) {
      product.name = name;
      product.price = price;
      product.stock = stock;
      await product.save();
      res.json(product);
    } else {
      res.status(404).json({ error: 'Product tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      await product.destroy();
      res.json({ message: 'Product berhasil dihapus' });
    } else {
      res.status(404).json({ error: 'Product tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
