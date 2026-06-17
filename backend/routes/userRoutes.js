import express from "express";
const router = express.Router();
router.get("/run",(req,res)=>{
    res.json({msg:"server running"})
})
export default router;