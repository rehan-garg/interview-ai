import "../style/home.scss"
import { useInterview } from "../hooks/useInterview"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"

export default function Home() {
    const {generateReport, reports, getReports} = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [selectedResume, setSelectedResume] = useState(null)
    const [isGenerating, setIsGenerating] = useState(false)
    const [generationError, setGenerationError] = useState("")
    const resumeInputRef = useRef()
    const navigate = useNavigate()

    useEffect(() => {
        getReports()
    }, [getReports])

    const handleGenerateReport = async () => {
        setIsGenerating(true)
        setGenerationError("")

        try {
            const data = await generateReport({jobDescription, selfDescription, resumeFile: selectedResume})
            navigate(`/interview/${data._id}`)
        } catch (error) {
            console.error(error)
            setGenerationError("We couldn't generate your report. Please try again.")
        } finally {
            setIsGenerating(false)
        }
    }

    const handleReset = () => {
        setJobDescription("")
        setSelfDescription("")
        setSelectedResume(null)
    }

    const formatReportDate = (createdAt) => {
        const date = new Date(createdAt)

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable"
        }

        return new Intl.DateTimeFormat("en", {
            month: "short",
            day: "numeric",
            year: "numeric"
        }).format(date)
    }

    return (
        <main className="home">
            <section className="report-builder" aria-labelledby="report-title">
                <header className="report-header">
                    <span className="eyebrow">
                        <span aria-hidden="true">✦</span> AI tailored preparation
                        <span className="status-dot" aria-hidden="true" />
                    </span>
                    <h1 id="report-title">Generate Your Custom Interview Readiness Report</h1>
                    <p>
                        Align your real-world experience against role requirements with instant gap
                        analysis, likely questions, and tailored STAR responses.
                    </p>
                </header>

                <form className="interview-input-group" onReset={handleReset}>
                    <section className="panel job-panel" aria-labelledby="job-title">
                        <div className="panel-heading">
                            <span className="heading-icon" aria-hidden="true">▱</span>
                            <div>
                                <h2 id="job-title">Target Job Description</h2>
                                <p>Role specifications &amp; technical criteria</p>
                            </div>
                            <span className="heading-note">Paste text or requirements</span>
                        </div>

                        <label className="visually-hidden" htmlFor="jobDescription">
                            Target job description
                        </label>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            id="jobDescription"
                            name="jobDescription"
                            placeholder={`Paste full job description, responsibilities, required qualifications, or key skills...\n\n e.g. "We are looking for a Staff Frontend Engineer proficient in React, TypeScript, and micro-frontend architectures with 6+ years designing high-throughput web applications..."`}
                        />
                        <div className="field-footer">
                            <span><span className="footer-dot" /> Add the full role description for best results</span>
                            <button className="text-button" type="reset">Clear</button>
                        </div>
                    </section>

                    <div className="right">
                        <section className="panel resume-panel" aria-labelledby="resume-title">
                            <div className="panel-heading">
                                <span className="heading-icon" aria-hidden="true">▣</span>
                                <div>
                                    <h2 id="resume-title">Resume</h2>
                                </div>
                                <span className="heading-note"><span aria-hidden="true">✧</span> Upload resume &amp; self description together for best results</span>
                            </div>

                            <label className={`upload-area${selectedResume ? " upload-area--selected" : ""}`} htmlFor="resume">
                                <input
                                    ref={resumeInputRef}
                                    onChange={(event) => setSelectedResume(event.target.files?.[0] ?? null)}
                                    type="file"
                                    name="resume"
                                    id="resume"
                                    accept=".pdf,application/pdf"
                                />
                                <span className="upload-icon" aria-hidden="true">{selectedResume ? "✓" : "⇧"}</span>
                                <strong className={selectedResume ? "upload-file-name" : ""} aria-live="polite">
                                    {selectedResume ? selectedResume.name : "Click to browse for your PDF"}
                                </strong>
                                <span className="upload-hint">
                                    {selectedResume
                                        ? `Selected for upload · ${(selectedResume.size / 1024).toFixed(0)} KB`
                                        : "PDF up to 3MB (ATS format optimized)"}
                                </span>
                            </label>
                        </section>

                        <section className="panel description-panel" aria-labelledby="description-title">
                            <div className="panel-heading">
                                <span className="heading-icon" aria-hidden="true">▧</span>
                                <div>
                                    <h2 id="description-title">Self Description &amp; Career Narrative</h2>
                                </div>
                                <span className="heading-note">Optional boost</span>
                            </div>

                            <label className="visually-hidden" htmlFor="selfDescription">
                                Self description and career narrative
                            </label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => setSelfDescription(e.target.value)}
                                id="selfDescription"
                                name="selfDescription"
                                placeholder="Describe yourself in a few sentences — your background, core strengths, years of experience, or specific areas you want to highlight for this interview..."
                            />
                        </section>

                        <button
                            onClick={handleGenerateReport}
                            className="button primary-button generate-button"
                            type="button"
                            disabled={isGenerating}
                            aria-busy={isGenerating}
                        >
                            {isGenerating ? (
                                <>
                                    <span className="generate-spinner" aria-hidden="true" />
                                    Generating report...
                                </>
                            ) : (
                                <>
                                    <span aria-hidden="true">ϟ</span>
                                    Generate Interview Report
                                    <span className="button-arrow" aria-hidden="true">→</span>
                                </>
                            )}
                        </button>
                        {generationError && <p className="generate-error" role="alert">{generationError}</p>}
                    </div>
                </form>
            </section>

            {
                reports.length > 0 && (
                    <section className="recent-reports">
                        <div className="recent-reports-heading">
                            <div>
                                <span className="recent-eyebrow">Saved reports</span>
                                <h2>My Recent Interview Plans</h2>
                            </div>
                            <span className="report-count">{reports.length} {reports.length === 1 ? "report" : "reports"}</span>
                        </div>
                        <ul className="reports-list">
                            {reports.map(report => (
                                <li key={report._id}>
                                    <button
                                        type="button"
                                        className="report-item"
                                        onClick={() => navigate(`/interview/${report._id}`)}
                                        aria-label={`Open ${report.title || "untitled"} interview plan`}
                                    >
                                        <span className="report-icon" aria-hidden="true">▱</span>
                                        <span className="report-details">
                                            <strong>{report.title || "Untitled Position"}</strong>
                                            <span className="report-meta">Generated on {formatReportDate(report.createdAt)}</span>
                                        </span>
                                        {typeof report.matchScore === "number" && (
                                            <span className="report-score" title="Match score">
                                                {report.matchScore}<small>%</small>
                                            </span>
                                        )}
                                        <span className="report-arrow" aria-hidden="true">→</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                )
            }
        </main>
    )
}
