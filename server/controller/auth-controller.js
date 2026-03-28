const RegisteredUser = require("../utils/auth-model");
const generateToken = require("../utils/jwt");
const bcrypt = require("bcryptjs");


const home = (req,res)=>{
        try {
                res.status(200).send("hi home");
        } catch (error) {
                res.status(400).send("error");
        }
}

const register = async (req,res)=>{
        try {
                const {nickname,email,password} = req.body;

                const userExist =await RegisteredUser.findOne({email});
                if(userExist){
                        return res.status(400).json({
                        message: `${email} is already registered`
                })
                }
                const user = await RegisteredUser.create({nickname,email,password});

                const token = generateToken(user);

                res.status(200).json({
                        message:"registration success",
                        token: token,
                        userId: user._id.toString(),
                });

                console.log(`${email} registered at `,new Date());
        } 
        catch (error) {
                res.status(500).json({message:"registration failed"});
        }
}
const login = async (req,res)=>{
        try {
                const {email,password} = req.body;

                const userExist = await RegisteredUser.findOne({email});

                if(!userExist){
                        return res.status(400).json({message:"invalid credentials"});
                }
                
                const isValidUser = await bcrypt.compare(password,userExist.password);
                
                if(isValidUser){
                        console.log(`${userExist.email} has logged in at ${new Date()}`);
                        res.status(200).json({
                                message:"login success",
                                token: generateToken(userExist),
                                userId: userExist._id.toString(),
                        })
                }
                else{
                       res.status(400).json({message:"invalid credentials"});
                }
        } catch (error) {
                res.status(500).json({message:"invalid credentials"});
        }
}
module.exports = {home, register, login};
