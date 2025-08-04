import Todo from "../models/todo_model.js";

export const createTodo = async (req, res) => {
  try {
    const { text, completed } = req.body;

    if (typeof text !== "string" || typeof completed !== "boolean") {
      return res.status(400).json({ message: "Invalid input data." });
    }

    const todo = new Todo({ text, completed });

    const newTodo = await todo.save();

    res.status(201).json({
      message: "Todo created successfully",
      todo: newTodo,
    });
  } catch (error) {
    console.error("Error while creating todo:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const getTodos=async (req,res)=>{
  try {
    const todos=await Todo.find();
      res.status(201).json({
      message: "Todo fetched successfully",
      todo: todos,
    });
  } catch (error) {
  console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const updateTodo= async(req,res)=>{
  try {
  const todo= await Todo.findByIdAndUpdate(req.params.id,req.body,{
    new:true
  });
   res.status(201).json({
      message: "Todo updated successfully",
      todo: todo,
    });
} catch (error) {
  console.log(error);
  res.status(500).json({message:"internate server error(updation failed)"});
}
}

export const deleteTodo= async(req,res)=>{
  try {
  const todo= await Todo.findByIdAndDelete(req.params.id);
   res.status(201).json({
      message: "Todo deleted successfully",
      del_todo: todo,
    });
} catch (error) {
  console.log(error);
  res.status(500).json({message:"internate server error (deletion failed)"});
}
}
