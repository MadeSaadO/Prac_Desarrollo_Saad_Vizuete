// db.js - Configuracion de conexion a PostgreSQL usando pg.Pool
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'usuarios_db',
});

// Prueba de conexion al iniciar la aplicacion (Sesion 2 de la guia de practica)
pool
  .query('SELECT * FROM usuarios')
  .then(() => console.log('Conexion a PostgreSQL establecida correctamente.'))
  .catch((err) => console.error('Error al conectar con PostgreSQL:', err.message));

module.exports = pool;
