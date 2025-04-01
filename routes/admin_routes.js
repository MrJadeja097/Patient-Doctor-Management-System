// importing the routes library
const adminRoutes = require('express').Router();



adminRoutes.get('/dashboard',(req,res)=>{
    res.render('doctor_list');
});
adminRoutes.get('/p-dashboard',(req,res)=>{
    res.render('patient-dashboard');
});
module.exports = adminRoutes;