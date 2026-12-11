import axios from "axios"

const api = axios.create({
    baseURL:"http://localhost:5000",
    withCredentials: true,
})

/**
 * @description generates interview report based on user self description, job description and resume
 */
export const generateInterviewReport = async ({
    jobDescription,
    selfDescription,
    resumeFile
}) => {
    const formData = new FormData();

    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resumeFile);

    const response = await api.post('/api/interview', formData);

    return response.data;
}

/**
 * @description gets interview report by id
 */
export const getInterviewReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`)

    return response.data
}

/**
 * @description gets all interview reports of logged in user
 */
export const getAllInterviewReports = async () => {
    const response = await api.get('/api/interview')

    return response.data
}

/**
 * @description generates resume based on user self description, job description and resume
 */

export const generateResumePdf = async (interviewId) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewId}`, null, {
        responseType: 'blob'
    })

    return response.data
}