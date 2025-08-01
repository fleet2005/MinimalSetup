const express = require("express");
const dotenv = require("dotenv").config;
const cors = require("cors")
const {connectDB} = require("./mongoconn.js");
const routerFunction = require("./routes.js");

const app = express();
const port = process.env.port || 1000;

connectDB();

app.listen(port, ()=>{
    console.log("Server started");
})

app.use("/", routerFunction);