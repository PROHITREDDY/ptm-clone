import {z} from "zod";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/usermodels.js"
   const userSchema = z.object({
        userName: z.string(),
        email: z.string().email(),
        password: z.string().min(6)
    })

export const signUp = async(req,res) =>{
 try{
   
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
    const token = jwt.sign({id: user._id, email: user.email},process.env.JWT_SECRET)

   
    res.status(201).json({msg: "user created successfully", token,})
}catch(error){
    console.error(error);
    return res.status(500).json({msg: "internal server error"})
}
}
export const signIn = async(req,res)=>{
    try{
        const {email, password} =req.body;

      const user = await User.findOne({email});

      if (!user){
        return res.status(404).json({msg: "user not found"});
      }

      const ismatch = await bcrypt.compare(password, user.password);
      
      if(!ismatch){
        return res.status(401).json({msg:"invalid credential"})
      }

        const token = jwt.sign({id: user._id, email: user.email},process.env.JWT_SECRET);
       
        res.status(200).json({msg: "user login successful",token})

    }catch(e){
        return res.status(500).json({msg: "server error",error: e.message})
    }
      
    }
    export const update = async(req,res)=>{
        try{
               const result = userSchema.safeParse(req.body);
        if(!result.success){
          return res.status(401).json({msg: "invalid"});
        }
        const {userName, email, password} = req.body;
        const updateUser = {}
        if(userName){
            updateUser.userName = userName;
        }
        if(email){
            updateUser.email = email;
        }
        if(password){
            updateUser.password = await bcrypt.hash(password,10)
        }
        await User.findByIdAndUpdate(req.user.id,updateUser)
         
        res.status(200).json({msg: "User update successfully"})

        }catch(e){
            return res.status(500).json({msg:"server error",err: e.message})
        }
       
    }

export const searchUser = async(req, res) =>{
    try{ 
        const filter = req.query.filter||"";
         const users = await User.find({
            userName:{
                $regex: filter,
                $options: "i"
            }
         })
       res.json({users: users.map((u)=>({id:u._id, userName: u.userName}))})

    }catch(e){
       res.status(500).json(e.message)
    }
      
}

    