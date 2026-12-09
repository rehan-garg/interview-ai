import axios from "axios"
import { jobDescription, resume, selfDescription } from "../../../../../Backend/src/services/temp"

const api = axios.create({
    baseURL:"http://localhost:5000",
    withCredentials: true,
})


export const generateInterviewReport = ({jobDescription, selfDescription, resume}) => {
    const formData = new FormData()
    formData.append("jobDescription", )
}