const express = require('express');
const router = express.Router();
const homeController = require('../controllers/home_controller.js');
router.get('/',homeController.home);
//for any further routes access from here
// router.use('/routerName', require('./routerfile'))
router.use("/users", require('./users'));
router.use("/password", require("./password.js"));
router.use("/posts", require('./posts.js'));
router.use("/comments",require('./comment.js'));
router.use("/likes",require('./likes.js'));
router.use('/api', require('./api'));
router.use('/friendships', require('./friendships.js'));
 console.log("router is running");
module.exports= router;
