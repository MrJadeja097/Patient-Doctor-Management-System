const express = require("express");
const {router} = require("./routes/routes");
const bodyParser = require('body-parser');
const cors = require("cors");
const path = require("path");
require('dotenv').config()

const app = express();
app.set("view engine","ejs");

// app.use(bodyParser.json())
// app.use(bodyParser.urlencoded({extended:true}))
app.use(express.json());
app.use(express.urlencoded({extended:true})); 

app.use("/",router);
 
app.listen(3000,()=>{
    console.log("server is running on port no 3000");
})