const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "atlas-dev-secret-change-me";
const TASKS_FILE = path.join(__dirname, "tasks.json");
const USERS_FILE = path.join(__dirname, "users.json");

const read = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return [];
  }
};
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

const app = express();
app.use(cors());
app.use(express.json());

const sign = (user) =>
  jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: "7d" });

app.post("/api/register", (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password || password.length < 4) {
    return res.status(400).json({ error: "Нэр болон 4+ тэмдэгттэй нууц үг оруулна уу" });
  }
  const users = read(USERS_FILE);
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ error: "Энэ нэр бүртгэлтэй байна" });
  }
  const user = { id: Date.now(), username, hash: bcrypt.hashSync(password, 10) };
  users.push(user);
  write(USERS_FILE, users);
  res.json({ token: sign(user), username: user.username });
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body || {};
  const user = read(USERS_FILE).find(
    (u) => u.username.toLowerCase() === (username || "").toLowerCase()
  );
  if (!user || !bcrypt.compareSync(password || "", user.hash)) {
    return res.status(401).json({ error: "Нэр эсвэл нууц үг буруу байна" });
  }
  res.json({ token: sign(user), username: user.username });
});

const auth = (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Нэвтрээгүй байна" });
  }
};

app.get("/api/tasks", auth, (req, res) => {
  res.json(read(TASKS_FILE).filter((t) => t.userId === req.user.id));
});

app.post("/api/tasks", auth, (req, res) => {
  const {
    title,
    description = "",
    status = "todo",
    priority = "medium",
    dueDate = "",
  } = req.body || {};
  if (!title) return res.status(400).json({ error: "Гарчиг шаардлагатай" });
  const tasks = read(TASKS_FILE);
  const task = {
    id: Date.now(),
    userId: req.user.id,
    title,
    description,
    status,
    priority,
    dueDate,
  };
  tasks.push(task);
  write(TASKS_FILE, tasks);
  res.json(task);
});

app.put("/api/tasks/:id", auth, (req, res) => {
  const tasks = read(TASKS_FILE);
  const i = tasks.findIndex((t) => t.id === +req.params.id && t.userId === req.user.id);
  if (i < 0) return res.status(404).json({ error: "Олдсонгүй" });
  tasks[i] = { ...tasks[i], ...req.body, id: tasks[i].id, userId: req.user.id };
  write(TASKS_FILE, tasks);
  res.json(tasks[i]);
});

app.delete("/api/tasks/:id", auth, (req, res) => {
  const tasks = read(TASKS_FILE);
  write(TASKS_FILE, tasks.filter((t) => !(t.id === +req.params.id && t.userId === req.user.id)));
  res.json({ ok: true });
});

app.listen(5000, () => console.log("Backend ajillaj baina: http://localhost:5000"));