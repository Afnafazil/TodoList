import express from "express";
// import { signup, login } from "../Controllers/userControllers.js";
import { signup, login } from "../Controllers/UserControllers.js";




const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);
export default router;