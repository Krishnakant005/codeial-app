  const express = require('express');
  const router = express.Router();
  //const passport= require('passport');
  const passport = require("../config/passport-local-strategy");
  const usersController = require('../controllers/users_controller.js')
  router.get("/profile/:id", passport.checkAuthentication, usersController.profile);
  router.post('/update/:id',passport.checkAuthentication,usersController.update);
  router.get('/sign-up', usersController.signUp);
  router.get('/sign-in', usersController.signIn);
  //router.get('/create', usersController.create);
  router.post("/create", usersController.create);
  router.get('/sign-out',usersController.destroySession);
  // use paassport as  middleware authenticate
  router.post('/create-session',passport.authenticate("local", {failureRedirect: "/users/sign-in", }),usersController.createSesson);
  router.get('/auth/google', passport.authenticate('google',{scope : ['profile', 'email']}));
  router.get('/auth/google/callback',passport.authenticate("google", {failureRedirect: "/users/sign-in",}),usersController.createSesson,);
  module.exports = router;