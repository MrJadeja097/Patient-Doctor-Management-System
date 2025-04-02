const { sendquery } = require("../config/dbconfig");
const { response } = require("../utils/general_response");


const listDoctors = async (req,res)=>{
    try {
        const [result] = await sendquery('select s.id,s.firstname,s.lastname,s.profile_pic,s.gender,s.email,s.mobile, dd.degree,dd.department from staff as s join doctor_details as dd on s.id=dd.doctor_id  where role_id=2 and is_deleted=0');
        console.log("doctors : ",result);
        return response(res,{success:true,data:result},"doctors fetch successful.",200);
    } catch (error) {
        console.log("list doctors error : ",error);
        return response(res, {success: false, Error: error}, "server Error.", 500)
    }
}
 
const doctorDetails = async (req,res)=>{
    try {
        const [basic_details] = await sendquery(`select * from staff where id = ${req.params.id} and role_id = 2;`);
        console.log("doctors basic details : ",basic_details);
        const [doctor_details] = await sendquery(`select * from doctor_details where doctor_id = ${req.params.id}`);
        console.log("doctor details : ",doctor_details);
        const [doctor_avail_details] = await sendquery(`select * from doctor_avail_details where doctor_id = ${req.params.id}`);
        console.log("doctor avail details : ",doctor_avail_details);

        return response(res,{success:true,data:{basic_details,doctor_details,doctor_avail_details}},"doctor details fetch successful.",200);
    } catch (error) {
        console.log("doctor details error : ",error);
        return response(res, {success: false, Error: error}, "server Error.", 500)
    }
}

const deleteDoctor = async (req,res)=>{
    try {
        const result = await sendquery(`update staff set is_deleted=1 where id=${req.params.id}`)
        console.log("delete doctor : ",result);
        return response(res,{success:true,data:{}},"doctor delete successful.",200);
    } catch (error) {
        console.log("doctor delete error : ",error);
        return response(res, {success: false, Error: error}, "server Error.", 500)
    }
}
module.exports = {listDoctors,doctorDetails,deleteDoctor}