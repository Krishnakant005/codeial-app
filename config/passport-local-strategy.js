const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("../models/user");

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passReqToCallback: true,
    },
    async function (req, email, password, done) {
      try {
        const user = await User.findOne({ email });

        if (!user || user.password !== password) {
          req.flash("error", "Invalid username/password");
          return done(null, false);
        }

        return done(null, user);
      } catch (err) {
        req.flash("error", "Something went wrong");
        return done(err);
      }
    },
  ),
);
passport.serializeUser(function (user, done) {
  done(null, user.id);
});

passport.deserializeUser(async function (id, done) {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    console.log("Error in finding user --> Passport");
    done(err);
  }
});
//check if user is authenticated
passport.checkAuthentication = function(req,res,next){
    //if the user is signed in, then pass on the request to the next fucntion(controller's action)
    if(req.isAuthenticated()){
        return next();
    }
    return res.redirect('/users/sign-in');
}
passport.setAuthenticatedUser = function(req,res,next){
    if(req.isAuthenticated()){
        //req.user contains the current signed in user from the session cokiee                                                                                                                                                                                                                                                                                                                                                                                                            
        res.locals.user=req.user;
    }
    next();
}
module.exports = passport;
