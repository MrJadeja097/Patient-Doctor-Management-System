function response(res,data,message,statuscode = 200){

    return res.status(statuscode).json({data:data,message:message})

}

module.exports = {response}
