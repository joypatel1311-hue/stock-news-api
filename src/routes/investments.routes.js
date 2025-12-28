const express = require('express');
const router = express.Router();
const investmentsController = require('../controllers/investments.controller');

router.get('/', investmentsController.getAll);
router.post('/', investmentsController.create);
router.get('/:id', investmentsController.getById);
router.put('/:id', investmentsController.update);
router.delete('/:id', investmentsController.delete);

module.exports = router;