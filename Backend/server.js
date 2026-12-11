require("dotenv").config()

const app=require("./src/app")
const connectToDB=require("./src/config/database")
const invokeGeminiAi=require("./src/services/ai.service")
// const{resume,selfDescription,jobDescription}=require("./services/temp")
//const generateInterviewReport=require("./src/services/ai.service")
connectToDB()
//generateInterviewReport({resume,selfDescription,jobDescription})
app.listen(3000,()=>{
    console.log("server started and running");
})
