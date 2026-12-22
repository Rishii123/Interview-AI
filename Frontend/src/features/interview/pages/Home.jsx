import "../style/home.scss"
import React from 'react'
const Home = () => {
  return (
    <main className='home'>
        {/* //<div className="interview-input-group"> */}
            <div className="left">
                <textarea name="jobDesciption" id="jobDescription" placeholder="Enter job description">
                </textarea>
            </div>
            <div className="right">
                <div className="input-group">
                    <label htmlFor="resume">Upload Resume</label>
                    <input type="file" name="resume" id="resume" accept=".pdf"/>
                </div>
            
                <div className="input-group">
                    <label htmlFor="selfDescription">Self Description</label>
                    <textarea name="selfDescription" id="selfDescription" placeholder="Enter self description">
                    </textarea>
                </div>
                <button className='btn'>Generate Interview Report</button>
            </div>
        {/* //</div> */}
    </main>
    )
}

export default Home