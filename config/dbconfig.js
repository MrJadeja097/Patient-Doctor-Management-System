const mysql = require('mysql2/promise')
require('dotenv').config({path:'../.env'})

const con = mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE

})  

async function sendquery(query, values) {
    // console.log(process.env);
    
    const connection = await con.getConnection();
    try {
        const [result,fields] = await connection.query(query, values);
        
        return [result, fields]
    } catch (error) {
        console.error("Error in query.", error)
    }finally {
        connection.release();
    }
}



module.exports = {sendquery}