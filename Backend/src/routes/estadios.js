const router = require('express').Router();
const auth = require('../middleware/auth');
const { registrarEstadio,  obtenerEstadio} = require('../controllers/estadioController');

router.post('/registro', registrarEstadio);

router.get('/estadio', auth, obtenerEstadio);

router.get('/', (req, res) => res.json({ message: 'ruta estadios ok' }));

module.exports = router;