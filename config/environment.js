const fs = require("fs");
const rfs = require("rotating-file-stream");
const path = require("path");

const logDirectory = path.join(__dirname, "../production_logs");

if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory);
}

const accessLogStream = rfs.createStream("access.log", {
  interval: "1d",
  path: logDirectory,
});

const development = {
  name: "development",

  // Source files
  asset_path: "./assets",

  // Public files
  public_path: "./public/assets",

  session_cookie_key: process.env.CODEIAL_SESSION_COOKIE_KEY,

  db: process.env.CODEIAL_DB,

  smtp: {
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  },

  google_client_id: process.env.GOOGLE_CLIENT_ID,
  google_client_secret: process.env.GOOGLE_CLIENT_SECRET,
  google_callback_url: process.env.GOOGLE_CALLBACK_URL,

  JWT_SECRET: process.env.JWT_SECRET,

  morgan: {
    mode: "dev",
    options: {
      stream: accessLogStream,
    },
  },
};

const production = {
  name: "production",

  asset_path: process.env.CODEIAL_ASSET_PATH,
  public_path: process.env.CODEIAL_PUBLIC_PATH,

  session_cookie_key: process.env.CODEIAL_SESSION_COOKIE_KEY,

  db: process.env.CODEIAL_DB,

  smtp: {
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  },

  google_client_id: process.env.GOOGLE_CLIENT_ID,
  google_client_secret: process.env.GOOGLE_CLIENT_SECRET,
  google_callback_url: process.env.GOOGLE_CALLBACK_URL,

  JWT_SECRET: process.env.JWT_SECRET,

  morgan: {
    mode: "combined",
    options: {
      stream: accessLogStream,
    },
  },
};

module.exports =
  process.env.CODEIAL_ENVIRONMENT === "production" ? production : development;
