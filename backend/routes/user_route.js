import express from "express";
import { login, logout, register } from "../controllers/user_controller.js";

const router = express.Router(); // ✅ Fix is here

router.post("/signup",register);
router.post("/login",login);
router.get("/logout",logout);

export default router;
