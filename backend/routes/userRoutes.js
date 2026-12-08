const express = require("express")
const router = express.Router();

const {getUsers, getUser, updateUser, uploadProfilePhoto, getProfilePhoto} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload=require("../middleware/uploadmiddleware")
router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getuser",
    authmiddleware,
    getUser
)


router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
)

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateUser
)

module.exports = router;