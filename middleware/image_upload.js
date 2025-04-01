const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinaryConfig");
const { validateReceptionistDetails } = require("./receptionist_validation");
const Joi = require("joi");
const { response } = require("../utils/general_response");
const path = require("path");
const { nextTick } = require("process");

function uploadMiddleware(folderName) {

    const storage = new CloudinaryStorage({
      cloudinary: cloudinary,
      params: (req, file) => {
        const folderPath = `${folderName.trim()}`; 
        const fileExtension = path.extname(file.originalname).substring(1);
        const publicId = `${file.fieldname}-${Date.now()}`;
        
        return {
          folder: folderPath,
          public_id: publicId,
          format: fileExtension,
        };
      },
    });

     const fileFilter = async (req,file,cb)=>{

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
            dob: Joi.string().required().messages({
                "any.required": "🚫 Date of Birth is required!",
              }),
            address: joi.string().min(3).alphanum().required().messages({
                "string.min": "⚠️ Address should have a minimum length of 3 characters!",
                "string.empty": "⚠️ Address cannot be  empty!",
                "any.required": "🚫 Address is required!",
              }),
            
            gender: Joi.string().required().messages({
                "any.required": "⚠️ Gender is Required!"
            }),

            blood_group: Joi.string().required().messages({
                "any.required": "⚠️ Blood Group is Required!"
            }),
            
          });

            console.log("inide joi validation", req.body);
            try {
              const validateReceptionistData = await receptionist_detail.validateAsync(req.body, {
                abortEarly: false,
              });
              // console.log(validateReceptionistData);
              req.validateBodyData = validateReceptionistData;
              cb(null, true);
            } catch (error) {
                req.validationErrors = error.details;
                console.log("error",error);
                    cb(new Error("File validation failed"), false);
            }
          
        
      }
      const multerMiddleware = multer({
        storage: storage,
        limits: {
            fileSize: 1 * 1024 * 1024,
        },
        fileFilter: fileFilter,
    });
      return (req, res, next) => {
        multerMiddleware.single("profile_pic")(req, res, (err) => {
            try {
                if(err)
                    {
                        // console.log("file error",err);
                        if(req.validationErrors){
                            console.log('req validator' , req.validationErrors);
                            
                            return response(res,{error:req.validationErrors},"data error",400);
                        }
                        else{

                            return response(res,{},"File is too large",400);
                        }
                    }
                    next();
                
            } catch (error) {
                console.log("file error",error);
                return response(res,{},error,400);
            }
         
        });
    };
  }
  
  module.exports = {uploadMiddleware};

// add image_upload