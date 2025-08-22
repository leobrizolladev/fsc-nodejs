const express = require("express");
const UserModel = require("../src/models/user.model");

const app = express();
const port = 8080;

app.use(express.json());

app.set("view engine", "ejs");
app.set("views", "src/views");

app.use((req, res, next) => {
  console.log(`🚦 Request Type: ${req.method}`);
  console.log(`✏️ Content Type: ${req.headers["content-type"]}`);
  console.log(`📆 Date: ${new Date()}`);

  // Call the next middleware or route handler, non blocking application
  next();
});

app.get("/views/users", async (req, res) => {
  const users = await UserModel.find({});

  res.render("index", { users });
});

app.get("/users", async (req, res) => {
  try {
    const users = await UserModel.find({});

    res.status(200).json(users);
  } catch (err) {
    return res.status(500).send(err.message);
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await UserModel.findById(userId);

    res.status(200).json(user);
  } catch (err) {
    return res.status(500).send(err.message);
  }
});

app.post("/users", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);

    res.status(201).json(user);
  } catch (err) {
    return res.status(500).send(err.message);
  }
});

app.patch("/users/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const body = req.body;
    const user = await UserModel.findByIdAndUpdate(userId, body, { new: true });

    res.status(200).json(user);
  } catch (err) {
    return res.status(500).send(err.message);
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndDelete(id);
    res.status(200).json(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => console.log(`Run Express on port ${port}`));
