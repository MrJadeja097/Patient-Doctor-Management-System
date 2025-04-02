const nodemailer = require('nodemailer');
require('dotenv').config({path:'../.env'})

function mailSender(to,subject,text,html){
  const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
      user:process.env.SYSTEM_MAIL_ID,
      pass:process.env.SYSTEM_MAIL_PASS
    }
  })
  let mailOptions = {
    from:process.env.SYSTEM_MAIL_ID,
    to:to,
    subject:subject,
    text:text || '',
    html:html || '' 
  }
  
  transporter.sendMail(mailOptions,(error, info) =>{
         if (error) {
           console.log('Error in sending email  ' + error);
          //  return responce(res,{},error,400);
          return error;
         } else {
          console.log('Email sent: ' + info.response);
          return ;
          // return responce(res,{},'message sent successfully',200);
        }
    })
}

module.exports = { mailSender }