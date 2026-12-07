const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const users = [
  { id: 1, name: "Aniket Dalvi", role: "Admin" },
  { id: 2, name: "Rohan Sharma", role: "Developer" },
  { id: 3, name: "Priya Patil", role: "Manager" }
];

app.get("/", (req, res) => {
  res.json({ service: "user-service", status: "running", port: PORT });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
