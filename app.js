require('dotenv').config();
const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());

// Lee el curriculum completo desde la base de datos
async function leer() {
    const { rows } = await pool.query(
        'SELECT data FROM curriculum_data WHERE id = 1'
    );
    if (rows.length === 0) return {};
    return rows[0].data;
}

// Guarda el curriculum completo en la base de datos
async function editar(data) {
    await pool.query(
        'UPDATE curriculum_data SET data = $1 WHERE id = 1',
        [data]
    );
}

app.get('/', (req, res) => {
    res.send('Bienvenido a mi CV');
});

// ===================== CURRICULUM =====================

app.get('/curriculum', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

// ===================== EDUCACION =====================

app.get('/curriculum/educacion', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.educacion) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.educacion);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.get('/curriculum/educacion/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const educacion = data.curriculum.educacion.find((e) => e.id === id);

        if (!educacion) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }

        return res.status(200).json(educacion);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.post('/curriculum/educacion', async (req, res) => {
    try {
        const data = await leer();
        const nuevaEducacion = req.body;

        data.curriculum.educacion.push(nuevaEducacion);
        await editar(data);

        return res.status(201).json({
            message: 'Educación agregada correctamente',
            educacion: nuevaEducacion
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.put('/curriculum/educacion/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const indice = data.curriculum.educacion.findIndex((e) => e.id === id);

        if (indice === -1) {
            return res.status(404).json({ message: 'Educación no encontrada' });
        }

        data.curriculum.educacion[indice] = req.body;
        await editar(data);

        return res.status(200).json({
            message: 'Educación actualizada correctamente',
            educacion: data.curriculum.educacion[indice]
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.delete('/curriculum/educacion/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const indice = data.curriculum.educacion.findIndex((e) => e.id === id);

        if (indice === -1) {
            return res.status(404).json({ message: 'Educación no encontrada' });
        }

        const educacionEliminada = data.curriculum.educacion.splice(indice, 1);
        await editar(data);

        return res.status(200).json({
            message: 'Educación eliminada correctamente',
            educacion: educacionEliminada[0]
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

// ===================== EXPERIENCIA =====================

app.get('/curriculum/experiencia', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.experiencia) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.experiencia);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.get('/curriculum/experiencia/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const experiencia = data.curriculum.experiencia.find((ex) => ex.id === id);

        if (!experiencia) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }

        return res.status(200).json(experiencia);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.post('/curriculum/experiencia', async (req, res) => {
    try {
        const data = await leer();
        const nuevaExperiencia = req.body;

        data.curriculum.experiencia.push(nuevaExperiencia);
        await editar(data);

        return res.status(201).json({
            message: 'Experiencia agregada correctamente',
            experiencia: nuevaExperiencia
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.put('/curriculum/experiencia/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const indice = data.curriculum.experiencia.findIndex((e) => e.id === id);

        if (indice === -1) {
            return res.status(404).json({ message: 'Experiencia no encontrada' });
        }

        data.curriculum.experiencia[indice] = req.body;
        await editar(data);

        return res.status(200).json({
            message: 'Experiencia actualizada correctamente',
            experiencia: data.curriculum.experiencia[indice]
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.delete('/curriculum/experiencia/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const indice = data.curriculum.experiencia.findIndex((e) => e.id === id);

        if (indice === -1) {
            return res.status(404).json({ message: 'Experiencia no encontrada' });
        }

        const experienciaEliminada = data.curriculum.experiencia.splice(indice, 1);
        await editar(data);

        return res.status(200).json({
            message: 'Experiencia eliminada correctamente',
            experiencia: experienciaEliminada[0]
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

// ===================== HABILIDADES =====================

app.get('/curriculum/habilidades', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.habilidades) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.habilidades);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.get('/curriculum/habilidades/blandas', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.habilidades || !data.curriculum.habilidades.blandas) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.habilidades.blandas);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.post('/curriculum/habilidades/blandas', async (req, res) => {
    try {
        const data = await leer();
        const nuevaHabilidad = req.body;

        data.curriculum.habilidades.blandas.push(nuevaHabilidad);
        await editar(data);

        return res.status(201).json({
            message: 'Habilidad blanda agregada correctamente',
            habilidades: nuevaHabilidad
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.get('/curriculum/habilidades/tecnicas', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.habilidades || !data.curriculum.habilidades.tecnicas) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.habilidades.tecnicas);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.post('/curriculum/habilidades/tecnicas', async (req, res) => {
    try {
        const data = await leer();
        const nuevaHabilidad = req.body;

        // BUG ORIGINAL: aquí se insertaba en "blandas" en vez de "tecnicas". Corregido.
        data.curriculum.habilidades.tecnicas.push(nuevaHabilidad);
        await editar(data);

        return res.status(201).json({
            message: 'Habilidad técnica agregada correctamente',
            habilidades: nuevaHabilidad
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

// ===================== IDIOMAS =====================

app.get('/curriculum/idiomas', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.idiomas) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.idiomas);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.get('/curriculum/idiomas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const idioma = data.curriculum.idiomas.find((i) => i.id === id);

        if (!idioma) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }

        return res.status(200).json(idioma);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.post('/curriculum/idiomas', async (req, res) => {
    try {
        const data = await leer();
        const nuevoIdioma = req.body;

        data.curriculum.idiomas.push(nuevoIdioma);
        await editar(data);

        return res.status(201).json({
            message: 'Idioma agregado correctamente',
            idiomas: nuevoIdioma
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.put('/curriculum/idiomas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const indice = data.curriculum.idiomas.findIndex((i) => i.id === id);

        if (indice === -1) {
            return res.status(404).json({ message: 'Idioma no encontrado' });
        }

        data.curriculum.idiomas[indice] = req.body;
        await editar(data);

        return res.status(200).json({
            message: 'Idioma actualizado correctamente',
            idioma: data.curriculum.idiomas[indice]
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.delete('/curriculum/idiomas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const data = await leer();

        const indice = data.curriculum.idiomas.findIndex((i) => i.id === id);

        if (indice === -1) {
            return res.status(404).json({ message: 'Idioma no encontrado' });
        }

        const idiomaEliminado = data.curriculum.idiomas.splice(indice, 1);
        await editar(data);

        return res.status(200).json({
            message: 'Idioma eliminado correctamente',
            idioma: idiomaEliminado[0]
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

// ===================== CERTIFICACIONES =====================

app.get('/curriculum/certificaciones', async (req, res) => {
    try {
        const data = await leer();
        if (!data.curriculum || !data.curriculum.certificaciones) {
            return res.status(404).json({
                message: 'Curriculum mal ejecutado o no se encuentra la ruta deseada'
            });
        }
        return res.status(200).json(data.curriculum.certificaciones);
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

app.post('/curriculum/certificaciones', async (req, res) => {
    try {
        const data = await leer();
        const nuevaCertificacion = req.body;

        // BUG ORIGINAL: se insertaba en "habilidades.blandas" en vez de "certificaciones". Corregido.
        data.curriculum.certificaciones.push(nuevaCertificacion);
        await editar(data);

        return res.status(201).json({
            message: 'Certificación agregada correctamente',
            certificaciones: nuevaCertificacion
        });
    } catch (err) {
        return res.status(500).json({ message: 'Error del servidor', error: err.message });
    }
});

// ===================== MANEJO DE RUTA NO ENCONTRADA =====================

app.use((req, res) => {
    res.status(404).json({ message: 'Recurso no encontrado' });
});

// Vercel importa "app" como función serverless (module.exports).
// Fuera de Vercel (entorno local), se levanta el servidor normalmente.
const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
}

module.exports = app;
