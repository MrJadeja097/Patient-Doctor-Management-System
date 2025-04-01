
//example how to execute query
const {sendquery} = require('../config/dbconfig')

async function result() {
    
    // const [result] = await sendquery('select * from staff');
    const [result] = await sendquery(
        `SELECT * FROM staff WHERE role_id="3" AND  is_deleted=0`
      );
    
    console.log(result);
}

result();