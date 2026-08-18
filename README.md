# API CV — API REST de Currículum

API REST construida con **Node.js + Express** y **PostgreSQL (Supabase)** para gestionar
la información de un currículum: educación, experiencia, habilidades, idiomas y
certificaciones.

## Tecnologías

- Node.js + Express 5
- PostgreSQL (Supabase)
- Despliegue en Vercel

## Estructura del proyecto

```
API CV/
├── app.js              # Rutas y lógica de la API
├── db.js                # Conexión a PostgreSQL
├── seed.js               # Script para poblar la base de datos con datos iniciales
├── curriculum/cv.json     # Datos iniciales (fuente para el seed)
├── vercel.json            # Configuración de despliegue en Vercel
├── .env.example            # Ejemplo de variables de entorno
└── package.json
```

## Configuración local

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Crear un archivo `.env` (basado en `.env.example`) con tu cadena de conexión real:
   ```
   DATABASE_URL=postgresql://usuario:password@host:5432/nombre_basedatos
   PORT=3000
   ```

3. Poblar la base de datos con los datos iniciales del CV:
   ```bash
   npm run seed
   ```

4. Levantar el servidor local:
   ```bash
   npm start
   ```
   La API quedará disponible en `http://localhost:3000`.

## Despliegue en Vercel

1. Crear un proyecto en [Supabase](https://supabase.com) y obtener la cadena de conexión
   (Project Settings → Database → Connection string → URI).
2. Subir el proyecto a un repositorio de GitHub (sin el `.env` ni `node_modules`).
3. Importar el repositorio en [Vercel](https://vercel.com/new).
4. En **Environment Variables**, agregar `DATABASE_URL` con la cadena real de Supabase.
5. Desplegar. Vercel entregará una URL pública, por ejemplo:
   `https://api-cv-tuusuario.vercel.app`
6. Ejecutar `npm run seed` **de forma local** (con el `.env` apuntando a la base de
   producción) para cargar los datos iniciales en la base remota.

## Endpoints disponibles

Base URL: `https://<tu-proyecto>.vercel.app`

| Método | Endpoint                                | Descripción                          |
|--------|------------------------------------------|---------------------------------------|
| GET    | `/`                                       | Mensaje de bienvenida                 |
| GET    | `/curriculum`                             | Obtiene el currículum completo        |
| GET    | `/curriculum/educacion`                   | Lista la educación                    |
| GET    | `/curriculum/educacion/:id`               | Obtiene un registro de educación      |
| POST   | `/curriculum/educacion`                   | Agrega un registro de educación       |
| PUT    | `/curriculum/educacion/:id`               | Actualiza un registro de educación    |
| DELETE | `/curriculum/educacion/:id`               | Elimina un registro de educación      |
| GET    | `/curriculum/experiencia`                 | Lista la experiencia laboral          |
| GET    | `/curriculum/experiencia/:id`             | Obtiene un registro de experiencia    |
| POST   | `/curriculum/experiencia`                 | Agrega experiencia                    |
| PUT    | `/curriculum/experiencia/:id`             | Actualiza experiencia                 |
| DELETE | `/curriculum/experiencia/:id`             | Elimina experiencia                   |
| GET    | `/curriculum/habilidades`                 | Lista todas las habilidades           |
| GET    | `/curriculum/habilidades/blandas`         | Lista habilidades blandas             |
| POST   | `/curriculum/habilidades/blandas`         | Agrega una habilidad blanda           |
| GET    | `/curriculum/habilidades/tecnicas`        | Lista habilidades técnicas            |
| POST   | `/curriculum/habilidades/tecnicas`        | Agrega una habilidad técnica          |
| GET    | `/curriculum/idiomas`                     | Lista idiomas                         |
| GET    | `/curriculum/idiomas/:id`                 | Obtiene un idioma                     |
| POST   | `/curriculum/idiomas`                     | Agrega un idioma                      |
| PUT    | `/curriculum/idiomas/:id`                 | Actualiza un idioma                   |
| DELETE | `/curriculum/idiomas/:id`                 | Elimina un idioma                     |
| GET    | `/curriculum/certificaciones`             | Lista certificaciones                 |
| POST   | `/curriculum/certificaciones`             | Agrega una certificación              |

### Ejemplo de consumo

**Obtener toda la educación:**
```bash
curl https://<tu-proyecto>.vercel.app/curriculum/educacion
```

**Agregar una nueva experiencia laboral:**
```bash
curl -X POST https://<tu-proyecto>.vercel.app/curriculum/experiencia \
  -H "Content-Type: application/json" \
  -d '{
        "id": "5",
        "empresa": "Nueva Empresa",
        "puesto": "Desarrollador",
        "inicio": "Enero 2026",
        "fin": "Actualidad",
        "descripcion": "Descripción del puesto"
      }'
```

**Actualizar un idioma:**
```bash
curl -X PUT https://<tu-proyecto>.vercel.app/curriculum/idiomas/2 \
  -H "Content-Type: application/json" \
  -d '{"id":"2","idioma":"Inglés","nivel":"C1"}'
```

**Eliminar un registro de educación:**
```bash
curl -X DELETE https://<tu-proyecto>.vercel.app/curriculum/educacion/3
```

## Notas de seguridad

- Las credenciales de la base de datos se manejan exclusivamente mediante la variable
  de entorno `DATABASE_URL`, configurada en el panel de Vercel. Nunca se incluyen en
  el código fuente ni se suben al repositorio.
