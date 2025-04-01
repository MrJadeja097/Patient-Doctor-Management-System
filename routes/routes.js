const express = require("express");
const { list_receptionist, add_receptionist_detail, delete_receptionist, update_receptionist } = require("../controller/admin_receptionist");

const {uploadMiddleware} = require("../middleware/image_upload");
const upload = uploadMiddleware("receptionist_profile_image");
const router = express.Router();


router.get("/list-receptionist",list_receptionist);

router.post("/add-receptionist",upload,add_receptionist_detail);

router.delete("/delete-receptionist",delete_receptionist);

// router.post("/edit-receptionist",upload,update_receptionist);

module.exports = {router};
