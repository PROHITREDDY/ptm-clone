import express from "express";
import {signUp,signIn}from "../controllers/userControllers.js"
import authMiddleware from "../middlewares/authMiddleware.js"
const router = express.Router();
router.post("/signUp",signUp)
router.post("/signin",signIn)
export default router;