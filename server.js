const express = require('express');
const app = express();
const path = require('path')
// creating the static paths
app.set('view engine','ejs'); // setting the view engine
app.use(express.static(path.join(__dirname, "views"))); 

app.use(express.static(path.join(__dirname, 'public')));

// importing the routes 
const adminRoutes = require('./routes/admin_routes.js');
app.use('/admin',adminRoutes);

app.listen(5000 , ()=>{
    console.log("Server started");
})
