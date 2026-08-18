require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('./db');

// Este script crea la tabla (si no existe) y carga los datos
// iniciales del archivo curriculum/cv.json a la base de datos.
// Se ejecuta UNA VEZ, de forma local, antes o después del despliegue:
//   node seed.js

async function seed() {
    const filePath = path.join(__dirname, 'curriculum', 'cv.json');
    const raw = fs.readFileSync(filePath, 'utf-8');
    const json = JSON.parse(raw);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS curriculum_data (
            id SERIAL PRIMARY KEY,
            data JSONB NOT NULL
        );
    `);

    const { rows } = await pool.query(
        'SELECT id FROM curriculum_data WHERE id = 1'
    );

    if (rows.length === 0) {
        await pool.query(
            'INSERT INTO curriculum_data (id, data) VALUES (1, $1)',
            [json]
        );
        console.log('✅ Datos insertados correctamente en curriculum_data.');
    } else {
        await pool.query(
            'UPDATE curriculum_data SET data = $1 WHERE id = 1',
            [json]
        );
        console.log('✅ Datos actualizados correctamente en curriculum_data.');
    }

    await pool.end();
}

seed().catch((err) => {
    console.error('❌ Error al poblar la base de datos:', err.message);
    process.exit(1);
});
