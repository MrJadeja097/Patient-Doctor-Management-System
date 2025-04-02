const db = require('../config/dbconfig');
const {response} = require('../utils/general_response')
const bcrypt = require('bcrypt');

exports.adminLoginPage = (req,res) =>{
    res.render('admin-login');
}

exports.adminLogin = async(req,res) =>{
    const [result] = await db.sendquery(`select * from staff where role_id = 1;`);

    try{
        const email = result[0].email;
        const password = result[0].password;

        const match_password = await bcrypt.compare(req.body.password,password);
        
        if(req.body.email === email && match_password === true){
            return response(res,'','User are Valid' , 200);
        }else{
            return response(res,'','Invalid Email or Password',401);
        }

    }catch(error){
        return response(res,'','Internal Server Error',500);
    }
}

exports.update_doctor_details = async(req,res) =>{
    const doctor_id = req.params.doctor_id;

    const query = `update staff set firstname = '${req.body.firstname}' , lastname = '${req.body.lastname}' , mobile = '${req.body.mobile}' , email = '${req.body.email}' , address = '${req.body.address}' , role_id = '${req.body.role_id}' , password = '${req.body.password}' , gender = '${req.body.gender}' , dob = '${req.body.dob}' , blood_group = '${req.body.blood_group}' where id = ${doctor_id}`;

    try{
        const [result] = await db.sendquery(query);
        console.log(`Data Updated Successfully ✅✅`);
        return response(res,'','Data Update Successfully',200);

    }catch(error){
        console.log(`Error while Update Record : ${error}`);
        return response(res,'','Internal Server Error',500);
    }
}
