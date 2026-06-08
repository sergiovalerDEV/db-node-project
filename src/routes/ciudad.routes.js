const { Router } = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/ciudad.controller');

const router = Router();

const validation = [
    body('name').notEmpty().withMessage('name es obligatorio'),
    body('country').notEmpty().withMessage('country es obligatorio'),
    body('coordinates.lat').isFloat().withMessage('coordinates.lat es obligatorio'),
    body('coordinates.lng').isFloat().withMessage('coordinates.lng es obligatorio'), body('timestamp').isNumeric().withMessage('timestamp debe ser numérico'),
    body('habitants').isNumeric().withMessage('habitants debe ser numérico'),
    body('image').notEmpty().withMessage('image es obligatoria'),
];

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', validation, controller.create);
router.put('/:id', validation, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
