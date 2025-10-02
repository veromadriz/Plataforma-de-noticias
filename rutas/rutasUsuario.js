const express = require("express");
const router = express.Router();
const usuarioController = require('../controladores/usuarioControlador');

router.get('',usuarioController.obtenerUsuario);
router.get('/:id', usuarioController.obtenerusuarioxid);
router.post('/', usuarioController.crearusuario);
router.post('/login', usuarioController.login);
router.put('/:id', usuarioController.modificarusuario);
router.delete('/:id', usuarioController.eliminarusuario);
module.exports = router;

