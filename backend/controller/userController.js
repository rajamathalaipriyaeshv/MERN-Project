const User = require("../models/userSchema")

const getUsers = async(req,res,next)=>{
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

const getUser = async(req,res,next)=>{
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

const updateUser = async(req,res,next)=>{
    try{
        const{id,name,email,age} = req.body
        const update = {}
        if(id===undefined){
            return res.status(400).json({
                success: false,
                message: "Need ID to update"
            })
        }
        if(name!==undefined) update.name = name
        if(name!==undefined) update.email = email
        if(name!==undefined) update.age = age

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success: false,
                message: "Field are empty"
            })
        }

        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-pass")

        if(!updateduser){
            return res.status(400).json({
                success: false,
                message: "No User found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Date Updated",
            data: updateduser
        })
    }
    catch(error){
        next(error)
    }
}


module.exports = {getUsers, getUser, updateUser}