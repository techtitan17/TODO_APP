import express from "express";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../controllers/todo_controller.js";

const router = express.Router(); // ✅ Fix is here

router.post("/create", createTodo);
router.get("/fetch",getTodos);
router.put("/update/:id",updateTodo);
router.delete("/delete/:id",deleteTodo);

export default router;
