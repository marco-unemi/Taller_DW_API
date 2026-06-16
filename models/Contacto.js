const mongoose = require('mongoose');

/**
 * Colección: contactos
 *
 * Campos obligatorios (5):
 *   nombre, apellido, telefono, email, direccion
 *
 * Campos opcionales (2):
 *   empresa, fechaNacimiento
 */
const contactoSchema = new mongoose.Schema(
  {
    // ── Campos obligatorios ─────────────────────────────
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    apellido: {
      type: String,
      required: [true, 'El apellido es obligatorio'],
      trim: true,
    },
    telefono: {
      type: String,
      required: [true, 'El teléfono es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Formato de email inválido'],
    },
    direccion: {
      type: String,
      required: [true, 'La dirección es obligatoria'],
      trim: true,
    },

    // ── Campos opcionales ───────────────────────────────
    empresa: {
      type: String,
      trim: true,
    },
    fechaNacimiento: {
      type: Date,
    },
  },
  {
    timestamps: true, // agrega createdAt y updatedAt automáticamente
    versionKey: false,
  }
);

module.exports = mongoose.model('Contacto', contactoSchema);
