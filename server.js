const express = require("express");
const app = express();
const users = require("./route/user.js");
const customers = require("./route/customer.js");

app.get("/", (req, res) => {
  res.send("Hi , i am root");
});

// users
// app.use("/users",users);
// customer
app.use("/customers",customers);

app.listen(3000, () => {
  console.log("server is listenin to 3000");
});
