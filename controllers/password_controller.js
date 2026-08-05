const crypto = require("crypto");
const User = require("../models/user");
const { transporter } = require("../config/nodemailer");

// Show "enter your email" form 
module.exports.forgotPassword = function (req, res) {
  return res.render("forgot_password", { title: "Forgot Password" });
};

// Handle form submit — generate token, email link
module.exports.sendResetLink = async function (req, res) {
  try {
    let user = await User.findOne({ email: req.body.email });

    if (!user) {
      req.flash("error", "No account with that email exists");
      return res.redirect(req.get("Referer") || "/");
    }

    // Generate a random token
    let token = crypto.randomBytes(20).toString("hex");

    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour from now
    await user.save();

    let resetUrl = `${process.env.APP_URL}/password/reset/${token}`;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: user.email,
      subject: "Password Reset Request",
      html: `
        <p>You requested a password reset.</p>
        <p><a href="${resetUrl}">Click here to reset your password</a></p>
        <p>This link expires in 1 hour. If you didn't request this, ignore this email.</p>
      `,
    });

    req.flash("success", "A reset link has been sent to your email");
   return res.redirect(req.get("Referer") || "/");
  } catch (err) {
    console.log("Error sending reset email:", err);
    req.flash("error", "Something went wrong, please try again");
   return res.redirect(req.get("Referer") || "/");
  }
};

// Show "enter new password" form (only if token is valid)
module.exports.resetPasswordForm = async function (req, res) {
  try {
    let user = await User.findOne({
      resetPasswordToken: req.params.token,
      resetPasswordExpires: { $gt: Date.now() }, // not expired
    });

    if (!user) {
      req.flash("error", "Password reset link is invalid or has expired");
      return res.redirect("/users/sign-in");
    }

    return res.render("reset_password", {
      title: "Reset Password",
      token: req.params.token,
    });
  } catch (err) {
    console.log("Error:", err);
    return res.redirect("/users/sign-in");
  }
};

// Handle new password submit
module.exports.resetPassword = async function (req, res) {
  try {
    let user = await User.findOne({
      resetPasswordToken: req.params.token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      req.flash("error", "Password reset link is invalid or has expired");
      return res.redirect("/users/sign-in");
    }

    if (req.body.password !== req.body.confirm_password) {
      req.flash("error", "Passwords do not match");
      return res.redirect(req.get("Referer") || "/");
    }

    // Set new password (assumes your User model hashes on save via a pre-save hook)
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    req.flash("success", "Password reset successful, please sign in");
    return res.redirect("/users/sign-in");
  } catch (err) {
    console.log("Error:", err);
    return res.redirect(req.get("Referer") || "/");
  }
};
