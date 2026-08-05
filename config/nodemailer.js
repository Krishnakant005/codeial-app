const nodemailer = require("nodemailer");
const ejs = require("ejs");
const path = require("path");

let transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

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
