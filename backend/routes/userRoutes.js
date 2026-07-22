import express from "express";
import {signUp, signIn, update, searchUser}from "../controllers/userControllers.js"
import authMiddleware from "../middlewares/authMiddleware.js"
const router = express.Router();
router.post("/signUp", signUp);
router.post("/signin", signIn);
router.post("/update", authMiddleware, update);
router.get("/bulk",searchUser)
export default router;