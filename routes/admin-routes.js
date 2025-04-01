const express = require('express');
const router = express.Router();
const adminController = require('../controller/admin-controller');
const multer = require('multer');

const upload = multer();


router.get('/admin/login-page',adminController.adminLoginPage);
router.post('/admin/login',upload.none(),adminController.adminLogin);
router.get('/admin/update-doctor-details/:doctor_id',adminController.update_doctor_details);

module.exports = router;