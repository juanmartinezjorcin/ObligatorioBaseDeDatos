const router = require('express').Router();
const auth = require('../middleware/auth');
const { registrarEstadio, obtenerEstadio, agregarSectoresAEstadio, listarEstadios } = require('../controllers/estadiosController');

router.post('/registro', auth, registrarEstadio);
router.get('/obtener', obtenerEstadio);
router.get('/listar', listarEstadios);
router.post('/agregarSectores', auth, agregarSectoresAEstadio);
router.get('/estadio', auth, obtenerEstadio);
router.get('/', (req, res) => res.json({ message: 'ruta estadios ok' }));

module.exports = router;