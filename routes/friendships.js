const express = require("express");
const router = express.Router();
const friendshipController = require("../controllers/friendships_controller.js");
const passport = require("../config/passport-local-strategy");

router.post(
  "/toggle/:id",
  passport.checkAuthentication,
  friendshipController.toggleFriendship,
);

module.exports = router;
