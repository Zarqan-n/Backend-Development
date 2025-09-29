const express = require('express')
const {udata} = require('./Host')

const path = require('path')

const userRouter = express.Router()

userRouter.get("/", (req, res, next) => {
    res.render("home",{udata});
})

module.exports = userRouter