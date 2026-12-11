const mongoose=require("mongoose")


const blacklistTokenSchema=new mongoose.Schema({
    token:{type: String,
        required: [true,"token is compalsary"]
    }
    },
{
    timestamp:true
}) 


const tokenBlacklistModel=mongoose.model("blacklistTokens",blacklistTokenSchema)

module.exports=tokenBlacklistModel