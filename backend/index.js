import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import todoRoute from './routes/todo_route.js'
import userRoute from "./routes/user_route.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4001;
const DB_URI = process.env.MONGO_URI;

app.use(express.json());
app.use("/todo", todoRoute);
app.use("/user",userRoute);
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Connect to MongoDB then start the server
try {
  await mongoose.connect(DB_URI);
  console.log(" Connected to MongoDB");

  app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error(" Failed to connect to MongoDB", error);
}
