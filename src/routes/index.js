const { Router } = require('express');
const ciudadRoutes = require('./ciudad.routes');
const lugarRoutes = require('./lugar.routes');

const router = Router();

router.use('/ciudades', ciudadRoutes);
router.use('/lugares', lugarRoutes);

module.exports = router;
