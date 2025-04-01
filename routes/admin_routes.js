// importing the routes library
const adminRoutes = require('express').Router();



adminRoutes.get('/dashboard',(req,res)=>{
    res.render('doctor_list');
});

module.exports = adminRoutes;