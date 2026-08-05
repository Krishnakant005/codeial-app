const User = require("../models/user.js");
const fs = require("fs");
const path = require("path");
const Friendship = require("../models/friendship.js");
module.exports.profile = async function (req, res) {
  try {
    const profile_user = await User.findById(req.params.id);

    let friendship = null;

    if (req.user) {
      friendship = await Friendship.findOne({
        $or: [
          {
            from_user: req.user._id,
            to_user: profile_user._id,
          },
          {
            from_user: profile_user._id,
            to_user: req.user._id,
          },
        ],
      });
    }

    return res.render("user_profile", {
      title: "profile",
      profile_user,
      friendship,
    });
  } catch (err) {
    console.log(err);
    return res.redirect("back");
  }
};
module.exports.update = async function (req, res) {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).send("Forbidden");
    }

    let user = await User.findById(req.params.id);
    User.uploadedAvatar(req, res, async function (err) {
      if (err) {
        console.log("*****Multer Error", err);
        return res.redirect(req.get("Referrer") || "/");
      }
      //console.log(req.file);
      user.name = req.body.name;
      user.email = req.body.email;
      // If a new avatar was uploaded
      if (req.file) {
        if (user.avatar) {
          const avatarPath = path.join(__dirname, "..", user.avatar);
          if (fs.existsSync(avatarPath)) {
            fs.unlinkSync(avatarPath);
          }
        }
        user.avatar = User.avatarPath + "/" + req.file.filename;
      }

      await user.save();
      return res.redirect(req.get("Referrer") || "/");
    });
  } catch (err) {
    console.log("Error in updating profile", err);
    return res.redirect("/");
  }
};
// render the sign up page
module.exports.signUp = function (req, res) {
  if (req.isAuthenticated()) {
    return res.redirect("/users/profile");
  }
  return res.render("user_sign_up", {
    title: " codeial | Sign Up",
  });
};
// render the sign in page
module.exports.signIn = function (req, res) {
  if (req.isAuthenticated()) {
    return res.redirect(`/users/profile/${req.user.id}`);
  }
  return res.render("user_sign_In", {
    title: " codeial | Sign In",
  });
};
// get the sign up data

module.exports.create = async function (req, res) {
  try {
    if (req.body.password !== req.body.confirm_password) {
      return res.redirect("back");
    }
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
      });
      return res.redirect("/users/sign-in");
    }
    return res.redirect(req.get("Referrer") || "/");
  } catch (err) {
    console.log("Error", err);
    return res.redirect(req.get("Referrer") || "/");
  }
};
module.exports.createSesson = function (req, res) {
  req.flash("success", "Logged in Successfully");
  return res.redirect("/");
};

module.exports.destroySession = function (req, res, next) {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    req.flash("success", "Logged out Successfully");
    return res.redirect("/");
  });
};
