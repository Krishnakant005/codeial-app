const passport = require("passport");
const crypto = require("crypto");
const GoogleStrategy = require("passport-google-oauth").OAuth2Strategy;
const User = require('../models/user.js');
const envi = require("./environment");
// Tell passport to use a new strategy for google login 
passport.use(
  new GoogleStrategy(
    {
      clientID: envi.google_client_id,
      clientSecret: envi.google_client_secret,
      callbackURL: envi.google_callback_url,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        //find a user
        let user = await User.findOne({
          email: profile.emails[0].value,
        });
        console.log(profile);
        if (user) {
          //if found user set this user as req.user
          return done(null, user);
        }
        // if no user found create create the user and set it as req.user
        user = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          password: crypto.randomBytes(20).toString("hex"),
        });

        return done(null, user);
      } catch (err) {
        console.log("Error in Google Strategy Passport", err);
        return done(err);
      }
    },
  ),
);

module.exports = passport;
