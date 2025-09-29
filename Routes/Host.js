const express = require('express');
const hostRouter = express.Router();

const udata = [];

hostRouter.get("/contact", (req, res) => {
  res.render("contact");
});

hostRouter.post("/contact", (req, res) => {
  udata.push(req.body);
  console.log(req.body);
  res.render("PostContact"); // send user to home after post
});

module.exports = { hostRouter, udata };
