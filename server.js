const express = require('express');
const app = express();
const PORT = 4000;

const sequelize = require('./config/database');
const productRoutes = require('./routes/productRoutes');
const Product = require('./models/product');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API CRUD sudah jalan! 🎉 Coba akses /products');
});

console.log('Isi productRoutes:', productRoutes);

// Routes
app.use('/products', productRoutes);

// Sync database
sequelize.sync()
  .then(() => {
    console.log('Database connected & synced');
    app.listen(PORT, () => {
      console.log(`Server jalan di http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Database error:', err);
  });
