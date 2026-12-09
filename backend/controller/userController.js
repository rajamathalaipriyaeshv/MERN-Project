const User = require("../models/userSchema")
const {PutObjectCommand,GetObjectCommand,DeleteObjectCommand} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const s3 = require("../config/s3");
const crypto = require("crypto");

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
        if(email!==undefined) update.email = email
        if(age!==undefined) update.age = age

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

const uploadProfilePhoto = async (req, res, next) => {
    try {
        // Check whether an image was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }
        
        // Generate a unique filename
        const fileExtension = req.file.mimetype.split("/")[1];
        const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;
        
        // Upload image to S3
        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });
        
        await s3.send(command);
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                profilePhoto: fileName
            },
            {
                new: true
            }
        );
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            imageKey: fileName
        });
        
    } catch (error) {
        console.error("Profile photo upload error:", error);
        
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getProfilePhoto = async (req, res, next) => {
    try {
        // Find the authenticated user's document
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        // Check whether the user has uploaded a photo
        if (!user.profilePhoto) {
            return res.status(404).json({
                success: false,
                message: "Profile photo not found"
            });
        }
        
        // Create a command to retrieve the S3 object
        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: user.profilePhoto
        });
        
        // Generate a temporary URL valid for one hour
        const imageUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600
        });
        
        return res.status(200).json({
            success: true,
            message: "Profile photo retrieved successfully",
            imageUrl
        });
        
    } catch (error) {
        console.error("Profile photo retrieval error:", error);
        
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve profile photo"
        });
    }
};


module.exports = {getUsers, getUser, updateUser, uploadProfilePhoto, getProfilePhoto}