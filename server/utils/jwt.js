const jwt = require("jsonwebtoken");
const generateToken = (user)=>{
        return jwt.sign(
                {
                        userId:user._id,
                        email:user.email,
                },
                process.env.SCODE_JWT   ,             {
                        expiresIn:"7d"
                });
}
module.exports = generateToken;