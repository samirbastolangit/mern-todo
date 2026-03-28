const mongoose = require("mongoose");
const Schema = new mongoose.Schema({
        nickname:{
                type:String,
                require:true,
        },
        email:{
                type:String,
                unique:true,
                require: true,
        },
        password:{
                type:String,
                require: true,
        },
        },
        { timestamps: true }
);
// setting bcryptjs 
const bcrypt = require("bcryptjs");
Schema.pre("save",async function(next){
        const user = this;
if(!user.isModified("password")){
        next();
}
try {
        var saltRound = 10;
        var hash_password = await bcrypt.hash(user.password, saltRound);
        user.password = hash_password;
} 
catch (error) {
        console.error("error in saving to dbs");
}
});

const RegisteredUser = new mongoose.model("RegisteredUser",Schema);

module.exports = RegisteredUser;