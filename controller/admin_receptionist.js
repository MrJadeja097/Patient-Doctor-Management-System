const Joi = require("joi");
const { sendquery } = require("../config/dbconfig.js");
const { response } = require("../utils/general_response");
const bcrypt = require("bcrypt")



// add receptionist details

const add_receptionist_detail = async (req, res) => {
  // console.log("inside receptionist data",req.body);
  // console.log("file name",req.file.filename);
  let filepath = `https://res.cloudinary.com/du0vfjinc/image/upload/v1743492178/${req.file.filename}`
  console.log(filepath);
  try {
    console.log("validation error",req.validationErrors);
    if(req.validationErrors) 
    {
      return response(res,{},req.validationErrors,400);
    }
    else{
      let saltRound = 10;
      let firstname = req.body.firstname;
      let lastname = req.body.lastname;
      let mobile = req.body.mobile;
      let email = req.body.email;
      let address = req.body.address;
      let role_id = parseInt(req.body.role_id);
      let gender = req.body.gender;
      let dob = req.body.dob;
      let blood_group = req.body.blood_group;
      let hashPassword = await  bcrypt.hash(req.body.password,saltRound);
      // console.log(hashPassword);


      const [result] = await sendquery(
        `     INSERT INTO staff (
        firstname, lastname, mobile, email, address, role_id, password, 
        gender, dob, blood_group, profile_pic
    ) VALUES (
        '${firstname}', '${lastname}', '${mobile}', '${email}','${address} ', ${role_id},
        '${hashPassword}', '${gender}', '${dob}', '${blood_group}', '${filepath}');`
      );
      mailSender(email,'Registration Acknowledgement','',
        `<h2>Congratulations ${firstname} ${lastname} !!, <br></h2><p>You are Successfully registered as receptionist in our organisation</p>
        <p>We are very happy to do work with you and may our relation add increadible values to our organization </p>
        `);
    return response(res, result,"Receptionist details inserted into database successfully!", 200);
  }

  } catch (error) {
    console.log(error);
    return response(res, {}, error, 400);
  }
};


//  all receptionist list

const list_receptionist = async (req,res) =>{
console.log('in list_receptionist');

  try {
    const [result] = await sendquery(
      `SELECT * FROM staff WHERE role_id="3" AND  is_deleted=0`
    );
    console.log(result);
    
    return  response(res, result,"all Receptionist list get successfully!", 200);
    
  } catch (error) {
    // console.log(error.stack);
    
    return  response(res, {},error, 400);
    
  }

};


// soft delete receptionist data 

const delete_receptionist = async (req,res) =>{
    try {
      console.log(req.body);
      let id = req.body.id;
      const [result] = await sendquery(
        `UPDATE staff SET is_deleted=1 WHERE id=${id}`
      );
      console.log(result);
      
      return  response(res, result,"receptionist data deleted ", 200);
      
    } catch (error) {
      // console.log(error.stack);
      return  response(res, {},error, 400);

    }
  
  };
  

// update receptionist data 

const update_receptionist = async (req,res) =>{

  let filepath = `https://res.cloudinary.com/du0vfjinc/image/upload/v1743492178/${req.file.filename}`
  console.log(filepath);
  try {
    console.log("validation error",req.validationErrors);
    if(req.validationErrors)
    {
      return response(res,{},req.validationErrors,400);
    }
    else{
      let id = req.body.id;
      let saltRound = 10;
      let firstname = req.body.firstname;
      let lastname = req.body.lastname;
      let mobile = req.body.mobile;
      let email = req.body.email;
      let address = req.body.address;
      let role_id = parseInt(req.body.role_id);
      let gender = req.body.gender;
      let dob = req.body.dob;
      let blood_group = req.body.blood_group;
      let hashPassword = await  bcrypt.hash(req.body.password,saltRound);
      // console.log(hashPassword);

      const [result2] = await sendquery(`DELETE FROM staff WHERE is_deleted=0 AND id=${id}`)

      const [result] = await sendquery(
        `     INSERT INTO staff (
        id,firstname, lastname, mobile, email, address, role_id, password, 
        gender, dob, blood_group, profile_pic
    ) VALUES ('${id}',
        '${firstname}', '${lastname}', '${mobile}', '${email}','${address} ', ${role_id},
        '${hashPassword}', '${gender}', '${dob}', '${blood_group}', '${filepath}');`
      );

    return response(res, result,"Receptionist details inserted into database successfully!", 200);
  }
 
  } catch (error) {
    console.log(error);
    return response(res, {}, error, 400);
  }

};




module.exports = {list_receptionist,add_receptionist_detail,delete_receptionist,update_receptionist};

//add admin_receptioist