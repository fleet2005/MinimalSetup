const express = require("express");
const router = express.Router();
const {home} = require("./controllerFunction.js")

router.get("/home", home);

module.exports = router;