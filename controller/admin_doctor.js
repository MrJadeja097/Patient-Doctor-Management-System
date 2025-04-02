const Joi = require("joi");
const { sendquery } = require("../config/dbconfig.js");
const { response } = require("../utils/general_response");
const { mailSender } = require('../utils/mail_sender.js');
// const { add_receptionist_detail } = require('./admin_receptionist.js')
const bcrypt = require("bcrypt")


const addDoctorBasicDetails = async (req, res) => {

  let filepath = `https://res.cloudinary.com/du0vfjinc/image/upload/v1743492178/${req.file.filename}`

  try {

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



      const [result] = await sendquery(
        `     INSERT INTO staff (
        firstname, lastname, mobile, email, address, role_id, password, 
        gender, dob, blood_group, profile_pic
    ) VALUES (
        '${firstname}', '${lastname}', '${mobile}', '${email}','${address} ', ${role_id},
        '${hashPassword}', '${gender}', '${dob}', '${blood_group}', '${filepath}');`
      );


      console.log(result.insertId);
      addDoctorDetails(req,result.insertId,res);
      addDoctorAvailDetails(req,result.insertId,res);
      mailSender(email,'Registration Acknowledgement','',
        `<h2>Congratulations ${firstname} ${lastname} !!, <br></h2><p>You are Successfully registered as doctor in our organisation</p>
        <p>We are very happy to do work with you and may our relation add increadible values to our organization </p>
        `);

  }

  } catch (error) {
    console.log(error);
    return response(res, {}, error, 400);
  }
};


async function addDoctorDetails(req,insertId,res){
    try{
        let data = req.body;
        
        let sql = `INSERT INTO doctor_details (doctor_id,department, degree, practicing_from, joining_date, rating, total_ratings, description) VALUES (?,?,?,?,?,?,?,?);`;
        let values = [
            insertId,
            data.department, 
            data.degree, 
            data.practicing_from, 
            data.joining_date, 
            data.rating, 
            data.total_ratings, 
            data.description
        ];
    
       let result = await sendquery(sql,values);
       console.log(result);
       return result;
        //    return response(res,{},'successfully inserted data in doctor_details table',200);
    }
    catch(error){
        // return response(res,{},'internal server error....',500);
        return error;
    }
}

async function addDoctorAvailDetails(req,insertId,res){
    try{
        let data = req.body;

        let len = data.start_time.length;
        for(let i = 0 ; i < len; i++){
            let values = [
                insertId,
                data.start_time[i]+':00',
                data.end_time[i]+':00',
                data.duration[i]
            ]
            let sql = `INSERT INTO doctor_avail_details (doctor_id,start_time,end_time,duration) VALUES (?,?,?,?);`;
            let [result] = await sendquery(sql,values);
            console.log(result);
            return result;
            // return response(res,{success:true},'successfully inserted data in avail_details table',200);
    }
}
    catch(error){
        // return response(res,{},'internal server error...',500);
        return error;
    }
}


module.exports = {
    addDoctorBasicDetails
}