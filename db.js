require('dotenv').config();
const { Pool } = require('pg');

// Pool de conexiones a PostgreSQL (Supabase).
// La cadena de conexión se toma de la variable de entorno DATABASE_URL,
// nunca se escribe aquí directamente.
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false } // requerido por Supabase
});

module.exports = pool;
