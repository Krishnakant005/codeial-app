//import router from './routes/index.js'
const express = require('express');
const router = require("./routes");
const cookieParser= require('cookie-parser');
const app = express();
const port =8000;
const db= require('./config/mongoose.js');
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
//use express router
app.use('/',router);
//set of view engine
app.set('view engine', 'ejs');
app.set('views','./views');

app.listen(port, function(err){
     if (err) {
       console.log(`Error in running the server: ${err}`);
     }
    console.log(`server is running on port :  ${port}`);
})