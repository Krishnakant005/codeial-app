const express = require('express');
const router = express.Router();
const userController = require('../controllers/users_controller.js')
router.get('/',userController.profile);

module.exports = router;