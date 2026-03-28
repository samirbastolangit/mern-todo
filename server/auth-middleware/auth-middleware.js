const jwt = require("jsonwebtoken");
const RegisteredUser = require("../utils/auth-model");

const authMiddleware = async (req,res, next) => {
        const token = req.header("Authorization");
        
        if(!token){
                return res.status(401).json({ message: "No token found" });
        }
        try{
                const jwtToken = token.replace("Bearer ","").trim();
                const isVerified = jwt.verify(jwtToken, process.env.SCODE_JWT);
                
                const userData = await RegisteredUser.findOne({ email: isVerified.email }).select({
                password: 0,
                });

        req.user = userData; // full user info
        req.token = jwtToken;
        req.userId = userData._id;
        next();
        }
        catch(err){
                return res.status(401).json({ message: `invalid token`});
        }
}
module.exports = authMiddleware;