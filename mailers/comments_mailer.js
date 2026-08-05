const nodeMailer = require("../config/nodemailer");

exports.newComment = async function (comment) {
  try {
    console.log("Inside newComment mailer");

    const htmlString = await nodeMailer.renderTemplate(
      { comment },
      "/comments/new_comments.ejs",
    );

    const info = await nodeMailer.transporter.sendMail({
      from: process.env.SMTP_USER,
      to: comment.user.email,
      subject: "New Comment Published!",
      html: htmlString,
    });

    console.log("Message sent:", info.messageId);
  } catch (err) {
    console.log("Error in sending mail:", err);
  }
};
