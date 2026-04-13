const express = require('express');
require('dotenv').config();
const { connectMySQL } = require('./config/mysql');
const { connectMongoDB } = require('./config/mongodb');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Rotas
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// Rota de saúde
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Servidor rodando e bancos conectados' });
});

// Inicialização dos bancos e do servidor
const startServer = async () => {
  try {
    await connectMySQL();
    await connectMongoDB();
    
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('Falha ao iniciar a aplicação:', error);
  }
};

startServer();
