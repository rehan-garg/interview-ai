import { generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf } from "../services/interview.api";
import { InterviewContext } from "../interview.context";
import { useCallback, useContext } from "react";

export const useInterview = () => {
    const context = useContext(InterviewContext)

    if(!context) {
        throw new Error("useInterview must be used within InterviewProvider")
    }

    const {loading, setLoading, report, setReport, reports, setReports} = context

    const generateReport = async ({jobDescription, selfDescription, resumeFile}) => {
        setLoading(true) 
        try {
            const response = await generateInterviewReport({jobDescription, selfDescription, resumeFile})
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.log(error)
            throw new Error("There was some error while generating your interview report", { cause: error })
        } finally {
            setLoading(false)
        }
    } 

    const getReportById = useCallback(async (interviewId) => {
        setLoading(true) 
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }, [setLoading, setReport])

    const getReports = useCallback(async () => {
        setLoading(false)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }, [])

    const getResumePdf = async (interviewReportId) => {
        try {
            const response = await generateResumePdf(interviewReportId)
            const url = window.URL.createObjectURL(new Blob([response], {type: 'application/pdf'}))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute('download', `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
        } catch (error) {
            throw new Error("Unable to download your resume.", { cause: error })
        }
    }

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }
}