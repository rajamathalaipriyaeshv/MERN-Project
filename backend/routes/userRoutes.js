const express = require("express")
const router = express.Router();

const {getUsers, getUser} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getuser",
    authmiddleware,
    getUser
)

module.exports = router;