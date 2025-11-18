const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// 1️⃣ CONNECT TO MONGODB (from Environment Variable)
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// 2️⃣ TODO SCHEMA
const TodoSchema = new mongoose.Schema({
  text: String,
});

const Todo = mongoose.model("Todo", TodoSchema);

// 3️⃣ GET ALL TODOS
app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// 4️⃣ ADD TODO
app.post("/todos", async (req, res) => {
  const newTodo = new Todo({ text: req.body.text });
  await newTodo.save();
  res.json(newTodo);
});

// 5️⃣ DELETE TODO
app.delete("/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// 6️⃣ START SERVER (Render needs dynamic port)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(Server running on port ${PORT});
});