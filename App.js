const express = require('express')
const app = express()
const path = require('path');
const parser = require('body-parser')

const userRouter = require('./Routes/User')
const {hostRouter} = require('./Routes/Host')

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(parser.urlencoded())
app.use("/",userRouter)
app.use(hostRouter)
app.use((req, res, next) => {
    res.status(404).send(`
            <h1>Page not found</h1>
        `)
})

const port = 3000
app.listen(port, () => {
    console.log(`Server runing at http://localhost:${port}`)
})