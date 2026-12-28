import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import { User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken"
import mongoose from "mongoose";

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
    res.status(400).json({
        message: "chai aur code"
    })
} )

export {
    registerUser,
}
