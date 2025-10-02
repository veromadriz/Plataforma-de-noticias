const express = require('express');
const router = express.Router();
const noticiaControlador = require('../controladores/noticiaControlador'); 

router.post('/', noticiaControlador.crearNoticia);
router.get('/', noticiaControlador.obtenerNoticias); 
router.get('/:id', noticiaControlador.obtenerNoticiaPorId);
router.put('/:id', noticiaControlador.actualizarNoticia);
router.delete('/:id', noticiaControlador.eliminarNoticia);

module.exports = router;
