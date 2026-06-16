const Contacto = require('../models/Contacto');

// ============================================================
// POST /api/contactos — Crear un contacto
// ============================================================
const crearContacto = async (req, res) => {
  try {
    const contacto = await Contacto.create(req.body);
    res.status(201).json({
      ok: true,
      mensaje: 'Contacto creado correctamente',
      data: contacto,
    });
  } catch (error) {
    res.status(400).json({
      ok: false,
      mensaje: 'Error al crear contacto',
      error: error.message,
    });
  }
};

// ============================================================
// GET /api/contactos — Consultar todos los contactos
// ============================================================
const obtenerContactos = async (req, res) => {
  try {
    const contactos = await Contacto.find();
    res.json({
      ok: true,
      total: contactos.length,
      data: contactos,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: 'Error al obtener contactos',
      error: error.message,
    });
  }
};

// ============================================================
// GET /api/contactos/:id — Consultar un contacto por ID
// ============================================================
const obtenerContactoPorId = async (req, res) => {
  try {
    const contacto = await Contacto.findById(req.params.id);
    if (!contacto) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Contacto no encontrado',
      });
    }
    res.json({ ok: true, data: contacto });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: 'Error al obtener contacto',
      error: error.message,
    });
  }
};

// ============================================================
// PUT /api/contactos/:id — Actualizar un contacto
// ============================================================
const actualizarContacto = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!contacto) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Contacto no encontrado',
      });
    }
    res.json({
      ok: true,
      mensaje: 'Contacto actualizado correctamente',
      data: contacto,
    });
  } catch (error) {
    res.status(400).json({
      ok: false,
      mensaje: 'Error al actualizar contacto',
      error: error.message,
    });
  }
};

// ============================================================
// DELETE /api/contactos/:id — Eliminar un contacto
// ============================================================
const eliminarContacto = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndDelete(req.params.id);
    if (!contacto) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Contacto no encontrado',
      });
    }
    res.json({
      ok: true,
      mensaje: 'Contacto eliminado correctamente',
      data: contacto,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: 'Error al eliminar contacto',
      error: error.message,
    });
  }
};

module.exports = {
  crearContacto,
  obtenerContactos,
  obtenerContactoPorId,
  actualizarContacto,
  eliminarContacto,
};
