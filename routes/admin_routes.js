const { listDoctors, doctorDetails, deleteDoctor } = require('../controller/admin.controller');

// importing the routes library
const adminRoutes = require('express').Router();



adminRoutes.get('/dashboard',(req,res)=>{
    res.render('doctor_list');
});

adminRoutes.route("/list-doctors").get(listDoctors)
adminRoutes.route("/doctor-details/:id").get(doctorDetails)
adminRoutes.route("/delete-doctor/:id").get(deleteDoctor)

adminRoutes.get('/receptionist',(req,res)=>{
    res.render('receptionist_list')
})
adminRoutes.get('/p-dashboard',(req,res)=>{
    res.render('patient-dashboard');
});
module.exports = adminRoutes;