const User = require("../models/userSchema")

const registerUser = async(req, res) =>{
    try{
        const { name, email, pass, age} = req.body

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

module.exports = {registerUser}