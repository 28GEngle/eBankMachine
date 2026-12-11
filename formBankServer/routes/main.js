const express = require("express");
const router = express.Router()

buttons = [
    ["Transactions","/transactions"],
    ["Checks","/checks"]
]

router.get("/home", (req, res) => {
    res.render("home.ejs", {debugAccess: true, buttons})
})

router.get("/login", (req, res) => {
    res.render("login.ejs")
})

module.exports = router;