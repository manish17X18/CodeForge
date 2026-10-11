const mongoose=require('mongoose');
require('dotenv').config();

async function database() {
    try {
        const response=await mongoose.connect(process.env.DB_URL);
        console.log("DB connected successfully")
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

module.exports=database