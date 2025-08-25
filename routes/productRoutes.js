// routes/productRoutes.js
const express = require('express');
const router = express.Router();   // ✅ pakai router

const productController = require('../controllers/productController');

// routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

// ✅ export router (bukan routers)
module.exports = router;
