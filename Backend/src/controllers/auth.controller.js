const userModel=require("../models/users.model")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken") 
const blacklistTokenModel=require("../models/blacklist.model");
const tokenBlacklistModel = require("../models/blacklist.model");

function authCookieOptions(){
    const isProduction=process.env.NODE_ENV==="production"
    return {
        httpOnly:true,
        secure:isProduction,
        sameSite:isProduction?"none":"lax",
        maxAge:24*60*60*1000
    }
}


//CONTROLLER TO REGISTER USER
/**
 * 
 * KAAAM H EME KI REGISTER KAISE KRE
 */
async function registerUserController(req,res){
    const {username,email,password}=req.body;
    if(!username||!password||!email){
        return res.status(400).json({message:"please provide all details,email,id,passwd"})
    }  
    
    const isUserAlreadyExists=await userModel.findOne({$or:[{username},{email}]})
console.log("1. DONE")
    if(isUserAlreadyExists){
        return res.status(400).json({
            message: "ACCOUNT ALREADY EXISTS"
        })
    }
    const hash=await bcrypt.hash(password,10)
    console.log("encryption done")
    const user=await userModel.create({
        username,
        password: hash,
        email
    })
    const token=jwt.sign({
        id: user._id,username: user.username
    },
    process.env.JWT_SECRET,
    {expiresIn: "1d"}
)
res.cookie("token",token,authCookieOptions())
res.status(201).json({
    message: "Registration successful",
    user: {
        id: user._id,
        username: user.username,
        email: user.email
    },
    token: token
});
}


async function loginUserController(req,res){
    const {email,password}=req.body
    const user=await userModel.findOne({email})
    if(!user){
        return res.status(401).json({message: "user dont exist"})
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(400).json({
            message: "INVALID PASSWD"
        })
    }

    const token=jwt.sign(
        {id:user._id, username:user.username},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )

    res.cookie("token",token,authCookieOptions())
    // res.status(200).json({message:"user logined successsfully"})

res.status(200).json({message:"user registered",
    user:{
        id: user._id,
        username: user.username,
        email: user.email
    },
    token:token
}) 
}

async function logoutUserController(req,res){
    const token=req.cookies.token
    if(token){
        await tokenBlacklistModel.create({token})
    }
    res.clearCookie("token",authCookieOptions())
    res.status(200).json({
        message: "DONE"
    })
}


async function getMeController(req,res){
    const user=await userModel.findById(req.user.id)
    res.status(200).json({
        message: "user details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email:user.email
        }
    })
}




module.exports={registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}
