const express = require("express");
const app = express();

app.use(express.json());

let items = [{ id: 1, name: "Item1" }];

app.get("/items", (req, res) => res.json(items));
app.post("/items", (req, res) => {
  items.push(req.body);
  res.send("Added");
});
app.put("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  items = items.map(i => i.id === id ? req.body : i);
  res.send("Updated");
});
app.delete("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(i => i.id !== id);
  res.send("Deleted");
});

app.listen(3000, () => console.log("Express server running..."));
