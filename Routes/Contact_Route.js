const express = require("express");
const {SUBMIT_DETAILS} = require("../Controller/contact_controller.js")
const Router = express.Router();

Router.post("/query",SUBMIT_DETAILS)

module.exports = Router;