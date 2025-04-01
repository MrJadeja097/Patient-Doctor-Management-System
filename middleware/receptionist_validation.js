const Joi = require("joi");
const { response } = require("../utils/general_response");
const express = require("express");
const app = express();
app.use(express.json());
// const bodyParser = require("body-parser");
// app.use(bodyParser.json())
// app.use(bodyParser.urlencoded({extended:true}))


const receptionist_detail = Joi.object({
  firstname: Joi.string()
      .min(3)
      .pattern(new RegExp("^[A-Za-z]+$"))
      .trim()
      .max(15)
      .required()
      .messages({
        "string.pattern.base":
          "⚠️ First Name should contain only alphabets and no spaces!",
        "string.empty": "⚠️ First Name cannot be empty!",
        "string.min":
          "⚠️ First Name should have a minimum length of 3 characters!",
        "string.max":
          "⚠️ First Name should have a maximum length of 15 characters!",
        "any.required": "🚫 First Name is required!",
      }),
    lastname: Joi.string()
      .min(3)
      .max(15)
      .pattern(new RegExp("^[a-zA-Z]+$"))
      .required()
      .messages({
        "string.min":
          "⚠️ Last Name should have a minimum length of 3 characters!",
        "string.max":
          "⚠️ Last Name should have a maximum length of 15 characters!",
        "string.empty": "⚠️ Last Name cannot be  empty!",
        "string.pattern.base": "⚠️ Last Name should contain only alphabets!",
        "any.required": "🚫 Last Name is required!",
      }),
    email: Joi.string().email().required().messages({
      "any.required": "⚠️ Email is Required!",
      "string.email": "🚫 Email is not Valid!",
    }),
    mobile: Joi.string()
      .pattern(new RegExp(/^[0-9]{10}$/))
      .messages({
        "string.pattern.base": "⚠️ Mobile Number must have 10 digits!",
        "any.required": "🚫 Mobile Number is required!",
      }),
    password :Joi.string()
    .pattern(
      new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()]).{8,}$")
    )
    .messages({
      "string.pattern.base":
        "⚠️Password must contain  Atleast 1 Upper Case character, 1 Lower Case character, 1 Special Character, 1 Number & 8 character Long!",
      "any.required": "⚠️ Password is Required!",
      "string.empty": "🚫 Password cannot be empty!",
    }),
    dob: Joi.string().required(),
    address: Joi.string().required(),
    role_id: Joi.string().required(),
    gender: Joi.string().required(),
    blood_group: Joi.string().required(),
  });
  
   
    const validateReceptionistDetails = async(req, res, next) => {
   
    console.log("inide joi validation", req.body);
  
    try {
      const validateReceptionistData = await receptionist_detail.validateAsync(req.body, {
        abortEarly: false,
      });
      // console.log(validateReceptionistData);
  
      next(); 
    } catch (error) {
        return response(res, {},error.details, 400);
    }
  }
  

module.exports = { validateReceptionistDetails}
  