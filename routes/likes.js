const express = require('express');
 const router = express.Router();
 const likeController = require('../controllers/likes_controller.js');
const passport = require("../config/passport-local-strategy");

router.post('/toggle', passport.checkAuthentication, likeController.create);

 module.exports = router;