const { GoogleGenAI } = require("@google/genai");
const {z} = require("zod");
const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});
const PRIMARY_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODEL = "gemini-3.1-flash-lite";
const RETRY_OPTIONS = {
    attempts: 3,
    initialDelay: 1,
    maxDelay: 3,
    expBase: 2,
    jitter: 0.2
};

//this schema is not for database but for AI to generate the interview report in a structured format. The AI will generate the report in this format and we will validate it using this schema.
const interviewReportSchema = z.object({
    matchScore: z.number().describe("Match score between 1 to 100 indicating the candidate and the job describe match").min(0).max(100),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("Technical Questions that can be asked in the interview").min(1),
        intention: z.string().describe("The intention behind asking the question").min(1),
        answers: z.string().describe("How to answer the question, what points to cover, and what approach to take").min(1),
    })).describe("Technical Questions that can be asked in the interview and how to answer them")  ,
    behaviouralQuestions: z.array(z.object({
        question: z.string().describe("Behavioural Questions that can be asked in the interview").min(1),
        intention: z.string().describe("The intention behind asking the question").min(1),
        answers: z.string().describe("How to answer the question, what points to cover, and what approach to take").min(1),
    })).describe("Behavioral Questions that can be asked in the interview and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("Skill that the candidate is lacking").min(1),
        severity: z.enum(["low", "medium", "high"]).describe("Severity of the skill gap"),
    })).describe("Skill gaps that the candidate has and their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("Day of the preparation plan").min(1),
        focus: z.string().describe("main Focus of the day in the preparation plan").min(1),
        tasks: z.array(z.string().describe("Tasks to be completed on the day")).min(1),
    })).describe("Preparation plan for the candidate to improve their skills and prepare for the interview"),
    title: z.string().describe("Title of the job for which the interview report is generated").min(1),
});
// const interviewReportSchemaJson = zodToJsonSchema(interviewReportSchema);
async function generateContent(model, prompt) {
    return ai.models.generateContent({
        model,
        contents:prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: z.toJSONSchema(interviewReportSchema),
            httpOptions: {
                retryOptions: RETRY_OPTIONS
            }
        }
    });
}

async function generateInterviewReport({resume, selfDescription, jobDescription}){
    const prompt=`Generate an interview report for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}
    `

    let response;
    try {
        response = await generateContent(PRIMARY_MODEL, prompt);
    } catch (error) {
        const status = error?.status ?? error?.statusCode;
        if (status !== 429 && status !== 503) {
            throw error;
        }

        console.warn(`Gemini model ${PRIMARY_MODEL} returned ${status}; trying fallback model ${FALLBACK_MODEL}.`);
        response = await generateContent(FALLBACK_MODEL, prompt);
    }

    if (!response.text) {
        throw new Error("AI returned an empty interview report");
    }

    const parsed = interviewReportSchema.safeParse(JSON.parse(response.text));
    if (!parsed.success) {
        throw new Error(`AI returned an invalid interview report: ${parsed.error.message}`);
    }

    return parsed.data;
}
module.exports=generateInterviewReport