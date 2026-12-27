import mongoose, {Schema} from "mongoose"
import mongooseAggregatePaginate from
"mongoose-aggregate-paginate-v2";

const videoSchema=new Schema(
    {
        videoFile:{
            type:String, //cloudinary url
            required:true
        },
        thumbnail:{
            type: String, //cloudinary url
            required:true
        },
        title:{
            type:String,
            required:true
        },
        description:{
            type:String, 
            required:true
        },
        duration:{
            type:Number, //cloudinary url jese hi kooi file upload krleta haii vese hi file ki information bhejta haii,time vgera vi bhejda haii
            required:true
        },
        views:{
            type:Number, //cloudinary url
            default:0
        },
        isPublished:{
            type: Boolean,
            default:true
        },
        owner:{
            type:Schema.Types.ObjectId,
            ref:"User"
        }
    },
    {
        timestamps:true
    }
)

VideoSchema.plugin(mongooseAggregatePaginate)
// aggreation is the function that move to advance level project
// bcrypt library for NODEJS and bcryptjs 

// bcrypt.js --helps to hash the password  
// jwt for the token json based on crptography algo , firstly headers then payload jo bhejna chahte ho payload me inject ho jananda h then secreat is the ting that protect evry data
export const Video=mongoose.model("Video",videoSchema)