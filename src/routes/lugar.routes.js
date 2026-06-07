const { Router } = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/lugar.controller');

const router = Router();

const validation = [
    body('name').notEmpty().withMessage('name es obligatorio'),
    body('coordinates').isArray({ min: 2, max: 2 }).withMessage('coordinates debe ser un array de 2 posiciones'),
    body('timestamp').isNumeric().withMessage('timestamp debe ser numérico'),
    body('ciudad_id').isNumeric().withMessage('ciudad_id es obligatorio y debe ser numérico'),
];

router.get('/ciudad/:ciudad_id', controller.getByCiudad);
router.get('/:id', controller.getById);
router.post('/', validation, controller.create);
router.put('/:id', validation, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
