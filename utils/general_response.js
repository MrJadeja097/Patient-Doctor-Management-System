function response(res,data,message,statuscode){

    return res.status(statuscode).json({data:data,message:message})

}

module.exports = {response}
