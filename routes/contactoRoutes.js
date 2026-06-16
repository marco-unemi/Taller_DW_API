const express = require('express');
const router = express.Router();
const {
  crearContacto,
  obtenerContactos,
  obtenerContactoPorId,
  actualizarContacto,
  eliminarContacto,
} = require('../controllers/contactoController');

router.post('/',    crearContacto);           // CREATE
router.get('/',     obtenerContactos);         // READ ALL
router.get('/:id',  obtenerContactoPorId);     // READ ONE
router.put('/:id',  actualizarContacto);       // UPDATE
router.delete('/:id', eliminarContacto);       // DELETE

module.exports = router;
