const express = require("express")
const router = express.Router();

const {registerUser, getUsers} = require("../controller/userController")
const {loginUser} = require("../controller/userController")

router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/getusers",getUsers)

module.exports = router;