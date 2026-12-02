const User = require("../models/userSchema")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req, res) =>{
    try{
        const { name, email, pass, age} = req.body
        const existinguser = await User.findOne( { email } )

        // if(!name || !email || !pass || !age){
        //     return res.status(400).json({
        //         success: false,
        //         message: "Field are missing",
        //         data:error
        //     })
        // }

        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "User already exist",
                data:email
            })
        }

        const hpass = await bcrypt.hash(pass,10)

        const data = new User({
            name,
            email,
            pass: hpass,
            age
        })

        await data.save()
        
        res.status(200).json({
            success: true,
            message: "Registration Successful",
            data: data
        })

    }catch(error){

        if(error.message === "validationError"){
            return res.status(400).json({
                success: false,
                message:error.message
            })
        }

        if(error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "User already exist"
            })
        }

        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

const loginUser = async(req,res)=>{

    try{
        const {email, pass} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found",
            })
        }
        const validpass = await bcrypt.compare(pass,user.pass)
        if(!validpass){
            return res.status(400).json({
                success: false,
                message: "Wrong Password",
         })
        }

        const token = jwt.sign({
            id: User._id,
            role: "user"
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES
        }
        )

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age
            }
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Login failed",
            data: error
        })
    }
}

const getUsers = async(req,res)=>{
    try{
        const users = await User.find().select("-pass")
        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        })
    }
    catch{
        res.status(500).json({
            success: false,
            message: "Failed to fetch"
        })
    }
}


module.exports = {registerUser, loginUser, getUsers}