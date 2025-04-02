import { response } from "../utils/general_response.js";

const joi = require("joi");


const add_doctor_joi_schema = joi.object({
  firstname: joi
    .string()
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
  lastname: joi
    .string()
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
  email: joi.string().email().required().messages({
    "any.required": "⚠️ Email is Required!",
    "string.email": "🚫 Email is not Valid!",
  }),
  mobile: joi
    .string()
    .pattern(new RegExp(/^[0-9]{10}$/))
    .messages({
      "string.pattern.base": "⚠️ Mobile Number must have 10 digits!",
      "any.required": "🚫 Mobile Number is required!",
    }),
  dob: joi.string(),

  address: joi.string().min(3).alphanum().required().messages({
    "string.min": "⚠️ Address should have a minimum length of 3 characters!",
    "string.empty": "⚠️ Address cannot be  empty!",
    "any.required": "🚫 Address is required!",
  }),

  degree: joi.string().min(3).alphanum().required().messages({
    "string.min": "⚠️ Degree should have a minimum length of 3 characters!",
    "string.empty": "⚠️ Degree cannot be  empty!",
    "any.required": "🚫 Degree is required!",
  }),

  description: joi.string().min(3).alphanum().required().messages({
    "string.min": "⚠️ Degree should have a minimum length of 3 characters!",
    "string.empty": "⚠️ Degree cannot be  empty!",
    "any.required": "🚫 Degree is required!",
  }),

  password: joi
    .string()
    .pattern(
      new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()]).{8,}$")
    )
    .messages({
      "string.pattern.base":
        "⚠️Password must contain  Atleast 1 Upper Case character, 1 Lower Case character, 1 Special Character, 1 Number & 8 character Long!",
      "any.required": "⚠️ Password is Required!",
      "string.empty": "🚫 Password cannot be empty!",
    }),

  gender: joi.string().required().message({
    "any.required": "🚫 gender is required!",
  }),

  blood_group: joi.string().required().message({
    "any.required": "🚫 blood_group is required!",
  }),

  department: joi.string().required().message({
    "any.required": "🚫 department is required!",
  }),

  practicing_from: joi.required().message({
    "any.required": "🚫 practicing_from is required!",
  }),

  joining_date: joi.required().message({
    "any.required": "🚫 joining_date is required!",
  }),
  start_time: joi.required().message({
    "any.required": "🚫 start_time is required!",
  }),
  end_time: joi.required().message({
    "any.required": "🚫 end_time is required!",
  }),

  duration: joi.required().message({
    "any.required": "🚫 duration is required!",
  })

});

export async function add_doctor_validation(req, res, next) {
  console.log("inside joi validation", req.body);


  try {
    const validateDoctorData = await add_doctor_joi_schema.validateAsync(req.body, {
      abortEarly: false,
    });
    // console.log(validateSignUpData);

    next();
  } catch (error) {
    // return response (res, {success: false, Error: error.details}, "Validation Error.", 400)
    return response (res, {}, error.details, 400)

  }
}
