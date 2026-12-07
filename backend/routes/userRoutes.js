const express = require("express")
const router = express.Router();

const {getUsers, getUser, updateUser, } = require("../controller/userController");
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

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateUser
)

module.exports = router;