const express = require("express");
const router = express.Router()

debugAccess = true;
managementAccess = true;

buttons = [
        [ "Transactions", "/transactions", "buttonA" ],
        [ "Checks", "/checks", "buttonB" ]
]
if (debugAccess) buttons.push([ "Debug", "/debug", "buttonC" ]);
if (managementAccess) buttons.push([ "Management", "/manage", "buttonD" ]);

data = {
    username: "USER",
    userdata: {
        digipogs: 9999999,
        debt: 999999999
    },

    buttons
}

router.get("/home", (req, res) => {
    res.render("main.ejs", data)
})

router.get("/login", (req, res) => {
    res.render("login.ejs")
})

module.exports = router;