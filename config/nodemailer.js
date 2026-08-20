const nodemailer = require("nodemailer");
const envi = require("./environment");
const ejs = require("ejs");
const path = require("path");

let transporter = nodemailer.createTransport(envi.smtp);

const renderTemplate = async (data, relativePath) => {
  try {
    return await ejs.renderFile(
      path.join(__dirname, "../views/mailers", relativePath),
      data,
    );
  } catch (err) {
    console.log("Error rendering template:", err);
  }
};

module.exports = {
  transporter,
  renderTemplate,
};
