require('dotenv').config();
const express = require('express');
const path = require('path');
const adminRoutes = require('./routes/admin-routes');  

const app = express();
const port = process.env.PORT;

app.set('views' , path.join(__dirname,'views'))
app.set('view engine' , 'ejs')
app.use(express.static('public'))


app.use(express.json());

app.use(adminRoutes);

app.listen(port , (req,res) =>{
    // Change Your Respected Ip Address And --- Not run on localhost or 127.0.0.1 ---
    console.log(`🚀 Server is Running on : http://192.168.22.225:${port}`);
})
