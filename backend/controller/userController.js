const User = require("../models/userSchema")

const registerUser = async(req, res) =>{
    try{
        const { name, email, pass, age} = req.body
        const existinguser = await User.find({email})
        if(!name || !email || !pass || !age){
            return res.status(400).json({
                success: false,
                message: "Field are missing",
                data:error
            })
        }
        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "User already exist",
                data:email
            })
        }

        const data = new User({
            name,
            email,
            pass,
            age
        })

        await data.save()
        
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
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
        const user = await User.find({email})
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found",
            })
        }
        if(user.pass !== pass){
            return res.status(400).json({
                success: false,
                message: "Wrong Password",
         })
        }
        res.status(200).json({
            success: true,
            message: "Login successful",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                pass:user.pass,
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

module.exports = {registerUser, loginUser}