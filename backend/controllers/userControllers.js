import {z} from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/usermodels.js"
const signUp = async(req,res) =>{
 try{
    const userSchema = z.object({
        userName: z.string(),
        email: z.string().email(),
        password: z.string().min(6)
    })

    const result = userSchema.safeParse(req.body);

      if (!result.success){
        return res.status(400).json({msg: "invalid credential"})
      } 
         const {userName,email,password} = result.data;

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({msg: "user already exists"})
        }
       const hasedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        userName, email, password: hasedPassword 
    });
    const token = jwt.sign({id: user._id,email: user.email},process.env.JWT_SECRET)

   
    res.status(201).json({msg: "user created successfully", token,})
}catch(error){
    console.error(error);
    return res.status(500).json({msg: "internal server error"})
}
}
export default signUp;