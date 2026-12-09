import express from "express";
import fs from "node:fs";
import { randomUUID } from "node:crypto";
let app = express();

let users = JSON.parse(fs.readFileSync("./data.json", "utf-8"));
let saveData = () => {
  fs.writeFileSync("./data.json", JSON.stringify(users, null, 2));
};

app.use(express.json());
app.post("/user", (req, res) => {
  let data = req.body;

  let userEmail = users.find((user) => {
    return user.email == data.email;
  });

  if (userEmail) {
    return res.json("user is already exist");
  }
  data.id = randomUUID();
  users.push(data);
  saveData();
  res.status(201).json("user added successfully");
});

app.patch("/user/:id", (req, res) => {
  let data = req.body;
  let id = req.params.id;
  let userId = users.find((user) => user.id === id);

  if (userId) {
    userId.age = data.age ?? userId.age;
    userId.name = data.name ?? userId.name;
    saveData();
    res.status(200);
    return res.json("user updated successfully");
  }
  res.status(404);
  return res.json("user not found");
});

app.delete("/user{/:id}", (req, res) => {
  let id = req.params.id;
  let userId = users.find((user) => user.id == id);
  if (userId) {
    users = users.filter((user) => user.id != id);
    saveData();
    res.status(200);
    return res.json("user deleted successfully");
  }
  res.status(404);
  res.json("user not found");
});

app.get("/user/getByName", (req, res) => {
  let name = req.query.name;
  let userName = users.find((user) => user.name == name);
  if (userName) {
    res.status(200);
    return res.json(userName);
  }
  res.status(404);
  return res.json("user not found");
});

app.get("/user", (req, res) => {
  res.status(200);
  return res.json(users);
});

app.get("/user/filter", (req, res) => {
  let { minAge } = req.query;
  let filterdAge = users.filter((user) => user.age >= minAge);
  res.status(200);
  return res.json(filterdAge);
});

app.get("/user/:id", (req, res) => {
  let id = req.params.id;
  let userId = users.find((user) => user.id == id);
  if (userId) {
    res.status(200);
    return res.json(userId);
  }
  res.status(404);
  return res.json("user not found");
});

app.listen(3000, () => {
  console.log("server is listening");
});
