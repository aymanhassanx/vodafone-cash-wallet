const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config()

const connectDb = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mini_wallet')
        console.log("DataBase Connected Successfully ^...^")
    }catch(error){
        console.log("Error To Connect DataBase");
        process.exit(1);
    }
}

module.exports = connectDb

