const mongoose = require("mongoose");

const connectDb = async()=>{
        try {
                await mongoose.connect(process.env.MONGODB_URI);
                console.log("db connected");
                
        } catch (error) {
                console.error(`error in db-${error}`);
                process.exit(0);
        }
}
module.exports = connectDb;