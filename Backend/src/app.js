const express=require("express");
const cookieParser=require("cookie-parser")
const cors=require("cors")

const app=express();
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:(origin,callback)=>{
        if(!origin){
            return callback(null,true)
        }
        const allowedOrigins=(process.env.FRONTEND_URL || "http://localhost:5173")
            .split(",")
            .map((url)=>url.trim())
            .filter(Boolean)
        return callback(null,allowedOrigins.includes(origin))
    },
    credentials:true
}))
app.get("/health",(req,res)=>{
    res.status(200).json({status:"ok"})
})
//NOW REQUIRING ALL THE ROUTES HERE
const authRouter=require("./routes/auth.routes")
const interviewRouter=require("./routes/interview.routes")

//USING ALL ROUTERS HERE
app.use("/api/auth",authRouter)
app.use("/api/interview",interviewRouter)
module.exports=app

