import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import { User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import { upload } from "../middlewares/multer.middlewares.js";

const registerUser = asyncHandler( async (req,res) => {
    //get user details from frontend
    //validation not empty
    // check if user already exists username ,email
    // check for images and then check for avatar
    // if yes upload them to cloudinary
    //create user object - create entry in db mtlb .create
    // remove pass and refresh token field field from response 
    // check for user creation
    // return res

    const {fullName,email,username,password }=req.body
    console.log("email: ",email);

    const avatarLocalPath = req.files?.path;
    const coverImageLocalPath = req.files?.path;

    // if(fullName == ""){
    //     throw new ApiError(400,"fullname is required")
    // }

    if(
        [fullName,email,username,password].some((field)=>
            field?.trim() === "")
    ) {
        throw new ApiError(400,"all fields are required")
    }

    const existedUser=await User.findOne({
        $or:[{ username },{ email }]
    })

    if (existedUser){
        throw new ApiError(409, "User with email or username already exists ")
    }

    // now multer gves u file ka access

// Multer gives access to uploaded files

// Avatar is required
    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required");
    }

// Upload avatar to Cloudinary
    const avatar = await uploadOnCloudinary(avatarLocalPath);

// Cover image is optional
    const coverImage = coverImageLocalPath
    ? await uploadOnCloudinary(coverImageLocalPath)
    : null;

    if (!avatar) {
        throw new ApiError(400, "Avatar upload failed");
}

const user = await User.create({
    fullName,
    avatar: avatar.url,
    coverImage: coverImage?.url || "",
    email,
    password,
    username: username.toLowerCase()
});

    // if user successfully bna hai to mongodb hr entry ke saath ._id lgejegi

    // .select ki ki select krna
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    // ki user aaya bi h 
    if(!createdUser){
        throw new ApiError(500,"Something went wrong while registering the user")
    }

    return res.status(201).json(
        new ApiResponse(200,createdUser,"User registered succesfully")
    )

})

export {
    registerUser,
}
