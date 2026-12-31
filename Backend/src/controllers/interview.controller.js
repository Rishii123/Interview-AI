
const { PDFParse } = require("pdf-parse");

const generateInterviewReport = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");
/**
 * 
 * @description generate interview report on basis of resume,self description and job description
 */
async function generateInterviewReportController(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a resume PDF"
            });
        }

        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        const resumeContent = await parser.getText();

        await parser.destroy();

        const { selfDescription, jobDescription } = req.body;
        if (!resumeContent?.text?.trim()) {
            return res.status(400).json({
                message: "The uploaded resume PDF does not contain readable text"
            });
        }
        if (!jobDescription?.trim()) {
            return res.status(400).json({
                message: "Job description is required"
            });
        }

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription
        });

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            ...interviewReportByAi
        });

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        });

    } catch (error) {
        console.error("Interview Report Error:", error);
        const aiServiceStatus = error.status ?? error.statusCode;
        const transientAiFailure = aiServiceStatus === 429 || aiServiceStatus === 503;

        return res.status(transientAiFailure ? aiServiceStatus : 500).json({
            message: transientAiFailure
                ? "The AI service is temporarily busy or rate-limited. Please try again shortly."
                : "Failed to generate interview report"
        });
    }
}



/**
 * @description get interview report by interviewId
 */
async function getInterviewReportByIdController(req, res) {
    const {interviewId}=req.params
    const interviewReport=await interviewReportModel.findOne({_id: interviewId,user:req.user.id})
    if(!interviewReport){
        return res.status(404).json({
            message:"Interview report not found"
        })
    }
    return res.status(200).json({
        message:"Interview report found",
        interviewReport
    })
}

/**
 * @description controller to get all interview reports of logged in user
 */
async function getAllInterviewReportsController(req,res){
    const interviewReports= await interviewReportModel.find({user:req.user.id}).sort({createdAt:-1}).select("-resume -selfDescription -jobDescription -__v-technicalQuestions -behavioralQuestiona -skillGaps -preparationPlan")
}
module.exports = { generateInterviewReportController, getInterviewReportByIdController ,getAllInterviewReportsController  };
