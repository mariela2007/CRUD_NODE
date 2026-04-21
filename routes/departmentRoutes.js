const express = require('express');
const router = express.Router();
const controller = require('../controllers/departmentController');

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/:id', controller.update);    // <--- Solo :id
router.delete('/:id', controller.delete); // <--- Solo :id

module.exports = router;