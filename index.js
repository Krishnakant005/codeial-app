//import router from './routes/index.js'
const express = require('express');
const router = require("./routes");
const app = express();
const port =8000;

//use express router
app.use('/',router)

app.listen(port, function(err){
     if (err) {
       console.log(`Error in running the server: ${err}`);
     }
    console.log(`server is running on port :  ${port}`);
})