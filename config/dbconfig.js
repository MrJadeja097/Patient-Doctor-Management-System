const mysql = require('mysql2/promise')
require('dotenv').config()

const con = mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE

})

console.log('above sendquery' , process.env.DB_HOST);

async function sendquery(query, values) {
    console.log(process.env.DB_HOST);
    

    try {
        console.log("in try dbconfig");
        
        const [result,fields] = await con.query(query, values);
        
        return [result, fields]
    } catch (error) {
        console.log(error.stack);
        
        console.error("Error in query.", error)
    }
}



module.exports = {sendquery}