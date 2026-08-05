const passport = require("passport");
const crypto = require("crypto");
const GoogleStrategy = require("passport-google-oauth").OAuth2Strategy;
const User = require('../models/user.js');
// Tell passport to use a new strategy for google login 
passport.use(
  new GoogleStrategy(
  {
    clientID: "REDACTED_CLIENT_ID", 
    clientSecret: "REDACTED_CLIENT_SECRET", 
    callbackURL: "http://localhost:8000/users/auth/google/callback",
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
