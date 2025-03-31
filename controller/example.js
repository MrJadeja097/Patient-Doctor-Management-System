
//example how to execute query
const {sendquery} = require('../config/dbconfig')

async function result() {
    
    const [result] = await sendquery('select * from staff');
    
    console.log(result);
}

result();