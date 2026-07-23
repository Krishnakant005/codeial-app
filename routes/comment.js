const express = require('express');
 const router = express.Router();
 const CommentController = require('../controllers/comments_controller.js');
const passport = require("../config/passport-local-strategy");


router.post('/create',passport.checkAuthentication,CommentController.create);
router.get('/destroy/:id',passport.checkAuthentication, CommentController.destroy);
module.exports = router;