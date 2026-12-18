const mongoose=require("mongoose");
/**
 * NEEDED FROM USER
 * -JD SCHEMA:STring
 * - RESUME'S TEXT:string
 * - SELF DESCRIPTION:string
 * 
 * WHAT WE'LL GIVE
 * -matchScore: Number
 * - Technical questions: [{
*                       question: "",
*                       intention: "",
*                       answers: ""
*                           }]
* - Behavioural questions: [{
*                       question: "",
*                       intention: "",
*                       answers: ""
*                           }]
* - Skill gaps : [{
*                   skill: "",
*                   severity: {
*                    type: String,
*             enum: ["low","medium","high"]
*                   }
*                   }]
* - preparation plan:[{
*                   day: Number,
*                   focus: String,
*                   tasks: [String]
*                      }]
 */

const technicalQuestionSchema=new mongoose.Schema({
    question:{
        type:String,    
        required:[true,"Technical question is required"]
    },
    intention:{ 
        type:String,
        required:[true,"Intention is required"]
    },
    answers:{
        type:String,
        required:[true,"Answers are required"]
    }
},{_id:false})


const behaviouralQuestionSchema=new mongoose.Schema({
    question:{
        type:String,    
        required:[true,"Behavioral Question is required"]
    },
    intention:{ 
        type:String,
        required:[true,"Intention is required"]
    },
    answers:{
        type:String,
        required:[true,"Answers are required"]
    }
},{_id:false})

const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"Skill is required"]
    },
    severity:{
        type:String,
        enum:["low","medium","high"]
    }
},{_id:false})


const preparationPlanSchema=new mongoose.Schema({
    day:{
        type:Number,
        required:[true,"Day is required"]
    },
    focus:{
        type:String,
        required:[true,"Focus is required"]
    },
    tasks:[{
        type:String,
        required:[true,"Task is required"]
    }]
},{_id:false})

const interviewReportSchema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:[true,"Job description is required"]
    },
    resume:{
        type:String
    },
    selfDescription:{
        type:String
    },
    matchScore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestions:[technicalQuestionSchema],
    behaviouralQuestions:[behaviouralQuestionSchema],
    skillGaps:[skillGapSchema],
    preparationPlan:[preparationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    title:{
        type: String,
        required: [true,"job title is required"]
    }
},{
    timestamps: true
})

const interviewReportModel=mongoose.model("interviewReport",interviewReportSchema)
module.exports=interviewReportModel;