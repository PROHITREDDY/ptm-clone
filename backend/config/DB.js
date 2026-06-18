import mongoose from "mongoose";
const connectDB = async()=>{
    try{
      mongoose.connect(process.env.MONGO_URL);
      console.log("mongoDB connected")
    }
    catch(e){
      console.log("msg:",e.message)
      process.exit(1);
    }   
}
export default connectDB;
