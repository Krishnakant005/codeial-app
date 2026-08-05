//import router from './routes/index.js'
const env = require("dotenv").config();
const express = require('express');
const router = require("./routes");
const cookieParser= require('cookie-parser');
const app = express();
const port =8000;
const db= require('./config/mongoose.js');
//used for session cookie

const session = require('express-session');
const passport = require('passport');
const passportLocal=require('./config/passport-local-strategy.js');
const passportJWT = require('./config/passport-jwt-strategy.js');
const passportGoogle =require('./config/passport-google-oauth2-strategy.js');
const {MongoStore}= require("connect-mongo");
const flash = require('connect-flash');
const customerMware= require('./config/middleware.js');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
const expressLayouts= require('express-ejs-layouts'); 
//use expressLayouts
app.use(expressLayouts);
//extract style and script from sub pages into the layouts
app.set('layout extractStyles',true);
app.set('layout extractScripts',true);
app.use(express.static('./assets'));
app.use('/uploads',express.static(__dirname + '/uploads'));

//set of view engine
app.set('view engine', 'ejs');
app.set('views','./views');
//mongo store is used to store the session cookie in the db
app.use(
  session({
    name: "codeial",
    secret: "blahsomething",
    saveUninitialized: false,
    resave: false,
    cookie: {
      maxAge: 1000 * 60 * 100,
    },
    store: MongoStore.create({
      mongoUrl: "mongodb://127.0.0.1:27017/codeial_development",
      autoRemove: "disabled",
    }),
  }),
);
app.use(passport.initialize());
app.use(passport.session());
app.use(passport.setAuthenticatedUser);
//use express router
app.use(flash());
app.use(customerMware.setFlash);
app.use('/',router);
app.listen(port, function(err){
     if (err) {
       console.log(`Error in running the server: ${err}`);
     }
    console.log(`server is running on port :  ${port}`);
})