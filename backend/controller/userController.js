const User = require("../models/userSchema")

const getUsers = async(req,res)=>{
    try{
        const users = await User.find().select("-pass")
        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        })
    }
    catch(error){
        next(error)
    }
}

const getUser = async(req,res)=>{
    try{
        const user = await User.findById(req.user.id).select("-pass")
        res.status(200).json({
            success: true,
            message: "Data fetched Successfully",
            data: user
        })
    }
    catch(error){
        next(error)
    }
}


module.exports = {getUsers, getUser}