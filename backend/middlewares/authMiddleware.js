import jwt from "jsonwebtoken";
 
const authMiddleware = (req,res,next)=>{
    const token = req.headers.authorization.split(" ")[1];
    if(!token){
        res.status(400).json({msg:"token missing"})
    }
    try{
        const decode = jwt.verify(token,process.env.JWT_SECRET);
        console.log(decode);
        req.user = decode;
        next();
    }catch(e){
       return res.status(400).json({msg: "token invalid"});
    }
}
export default authMiddleware;