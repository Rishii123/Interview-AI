import "../style/home.scss"
import {useState,useRef} from 'react'
import {useInterview} from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {
    const {loading,generateReport }=useInterview()
    const [jobDescription, setJobDescription] = useState('')
    const [selfDescription, setSelfDescription] = useState('')
    const [error, setError] = useState('')
    const resumeInputRef = useRef(null)

    const navigate=useNavigate()
    const handleSubmit=async(e)=>{
        e.preventDefault()
        const resumeFile=resumeInputRef.current?.files?.[0]
        if (!resumeFile) {
            setError('Please upload your resume as a PDF.')
            return
        }
        if (!jobDescription.trim()) {
            setError('Please enter a job description.')
            return
        }

        setError('')
        try {
            const data=await generateReport({jobDescription,selfDescription,resumeFile})
            navigate(`/interview/${data._id}`)
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to generate interview report. Please try again.')
        }
    }
    
    if(loading){
        return(
            <main className='loading-screen'>
                <h1>Generating Interview Report...</h1>
            </main>
        )
    }
  return (
    <main className='home'>
        {/* //<div className="interview-input-group"> */}
            <div className="left">
                <textarea name="jobDesciption" id="jobDescription" placeholder="Enter job description" onChange={(e) => setJobDescription(e.target.value)} value={jobDescription}>
                </textarea>
            </div>
            <div className="right">
                <div className="input-group">
                    <label htmlFor="resume">Upload Resume</label>
                    <input ref={resumeInputRef} type="file" name="resume" id="resume" accept=".pdf"/>
                </div>
            
                <div className="input-group">
                    <label htmlFor="selfDescription">Self Description</label>
                    <textarea name="selfDescription" id="selfDescription" placeholder="Enter self description" value={selfDescription} onChange={(e) => setSelfDescription(e.target.value)}>
                    </textarea>
                </div>
                {error && <p role="alert">{error}</p>}
                <button onClick={handleSubmit} className='btn'>Generate Interview Report</button>
            </div>
        {/* //</div> */}
    </main>
    )
}

export default Home