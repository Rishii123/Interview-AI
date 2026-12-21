const express=require("express")
const authMiddleware=require("../middelwares/auth.middelware")
const interviewController=require("../controllers/interview.controller")
const upload=require("../middelwares/file.middelware")

const interviewRouter=express.Router()


/**
 * @route POST /api/interview
 * @description generate new interview report on basis of resume,self description and job description
 * @accessprivate
 */
interviewRouter.post("/",authMiddleware.authUser,upload.single("resume"),interviewController.generateInterviewReportController)

/**
 * @route GET/api/interview/:intreviewId
 * @description get interview report by interviewId
 * @accessprivate
 */
interviewRouter.get("/report/:interviewId",authMiddleware.authUser,interviewController.getInterviewReportByIdController)

/**
 * @route GET/api/interview
 * @descriptionget all interview reports of logged in user
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)
module.exports=interviewRouter