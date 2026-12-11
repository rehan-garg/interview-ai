const pdfParse = require('pdf-parse')
const {generateInterviewReport, generateResumePdf} = require('../services/ai.service')
const interviewReportModel = require('../models/interviewReport.model')


/**
 * @description controller to generate interview report based on user self descroption, resume and job description
 */
async function generateInterviewReportController(req, res) {
    if (!req.file) {
        return res.status(400).json({
            message: "Resume file is missing"
        });
    }
    
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    const response = await generateInterviewReport({ 
        resume: resumeContent,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...response,
    })

    return res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport
    })
}


/**
 * 
 */
async function getInterviewReportByIdController(req, res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({
        _id: interviewId,
        user: req.user.id
    })

    if(!interviewReport) {
        return res.status(401).json({
            message: "Interview report not found"
        })
    }

    return res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    })
}

/**
 * @description controller to get all interview reports of a user
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({user: req.user.id}).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -updatedAt -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan ")

    return res.status(200).json({
        message: "Interview reports fecthed successfully",
        interviewReports
    })
}

/**
 * @description controller to generate resume PDF based on user self description, job description and resume
 */
async function generateResumePdfController(req, res) {
    const {interviewReportId} = req.params

    // console.log("Params:", req.params);
    // console.log("Interview Report ID:", req.params.interviewReportId);
    // console.log("Original URL:", req.originalUrl);

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if(!interviewReport) {
        return res.status(400).json({
            message: "Interview report not found"
        })
    }

    const {resume, selfDescription, jobDescription} = interviewReport

    const pdfBuffer = await generateResumePdf({resume, selfDescription, jobDescription})

    res.set({
        'Content-type': 'application/pdf',
        'Content-Disposition': `attachment; filename=resume_${interviewReport._id}.pdf` 
    })

    res.send(pdfBuffer)
}

module.exports = { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }