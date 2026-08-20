const mongoose = require('mongoose')

const mongo = process.env.MONGO_URL

const connectDB = async()=>{
    try{
        await mongoose.connect(mongo)
        console.log('database connected successfuly')
    }
    catch(e){
        console.log("connection failed" +e)
        process.exist(1)
    }
}

module.exports = connectDB