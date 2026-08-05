module.exports.setFlash = function (req, res, next) {
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error"),
  };

  console.log("Flash in locals:", res.locals.flash);

  next();
};
