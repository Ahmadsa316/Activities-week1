const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 4000;

const {
  getAllTodos,
  createTodo,
  getTodoById,
  updateTodo,
  deleteTodo
} = require("./todoHandlers");

app.use(bodyParser.json());

app.get("/todos", getAllTodos);
app.post("/todos", createTodo);
app.get("/todos/:todoId", getTodoById);
app.put("/todos/:todoId", updateTodo);
app.delete("/todos/:todoId", deleteTodo);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
