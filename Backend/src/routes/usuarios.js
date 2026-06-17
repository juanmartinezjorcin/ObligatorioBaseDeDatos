const router = require('express').Router();
const auth = require('../middleware/auth');
const { registrarUsuario, registrarUsuarioAdmin,  obtenerPerfil} = require('../controllers/usuariosController');


router.post('/registro', registrarUsuario);

router.post('/registro_admin', registrarUsuarioAdmin);

router.get('/perfil', auth, obtenerPerfil);

router.get('/', (req, res) => res.json({ message: 'ruta usuarios ok' }));

module.exports = router;