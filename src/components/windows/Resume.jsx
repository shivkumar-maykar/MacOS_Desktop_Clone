import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({windowName,setWindowstate}) => {
  return (
    <MacWindow windowName={windowName} setWindowstate={setWindowstate}>
        <div className="resume-window">
            <iframe src="/resume.pdf" frameborder="0"></iframe>
        </div>
    </MacWindow>
  )
}

export default Resume
