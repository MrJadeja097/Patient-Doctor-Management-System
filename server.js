const express = require('express');
const app = express();
const path = require('path')
const dotenv = require("dotenv")
const cors = require("cors")
dotenv.config({
  path: './.env'
})
app.use(
  cors({
    origin: true,
  })
);
// creating the static paths
app.set('view engine','ejs'); // setting the view engine
app.use(express.static(path.join(__dirname, "views"))); 

app.use(express.static(path.join(__dirname, 'public')));

// importing the routes 
const adminRoutes = require('./routes/admin_routes.js');
app.use('/admin',adminRoutes);

app.listen(process.env.PORT , ()=>{
  console.log(`🚀 Server is Running on : http://192.168.22.106:${process.env.PORT}`);
})
