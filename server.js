require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/database');
const contactoRoutes = require('./routes/contactoRoutes');

// Conectar a MongoDB
conectarDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta raíz — resumen de endpoints
app.get('/', (req, res) => {
  res.json({
    mensaje: '📒 API Agenda de Contactos — MongoDB + Node.js',
    endpoints: {
      'POST   /api/contactos':       'Crear contacto',
      'GET    /api/contactos':        'Listar todos los contactos',
      'GET    /api/contactos/:id':    'Obtener contacto por ID',
      'PUT    /api/contactos/:id':    'Actualizar contacto',
      'DELETE /api/contactos/:id':    'Eliminar contacto',
    },
  });
});

// Rutas principales
app.use('/api/contactos', contactoRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
