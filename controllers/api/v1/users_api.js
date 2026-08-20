const User = require("../../../models/user");
const envi = require("../../../config/environment");
const jwt = require("jsonwebtoken");

module.exports.createSession = async function (req, res) {
  try {
    let user = await User.findOne({ email: req.body.email });

    if (!user || user.password !== req.body.password) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    return res.status(200).json({
      message: "Sign in successful. Please keep your token safe.",
      data: {
        token: jwt.sign(user.toJSON(), envi.JWT_SECRET, {
          expiresIn: "100000",
        }),
      },
    });
  } catch (err) {
    console.log("Error:", err);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
