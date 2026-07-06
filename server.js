// server.js - Servidor Express: configuracion principal y arranque
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./routes/usuarios.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint raiz de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de usuarios funcionando correctamente' });
});

// Rutas del recurso usuarios
app.use('/usuarios', usuariosRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Recurso no encontrado' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
