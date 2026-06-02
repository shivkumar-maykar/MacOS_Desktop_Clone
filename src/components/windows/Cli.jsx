import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import './cli.scss'


const Cli = ({windowName,setWindowstate}) => {

    const ConsoleTerminal = Terminal.default;
    
    const data={ about: {
    description: 'About me',
    fn: () =>
      `Hi, I'm Shivkumar Maykar.
Web Developer passionate about modern web development.`
  },
education: {
    description: 'Education details',
    fn: () =>
      `B.E - Information Technology
       pursuing 2nd Year`
  },
  contact: {
    description: 'Contact information',
    fn: () =>
      `Email: shivkumarmaykar@gmail.com 
GitHub: github.com/shivkumar-maykar
LinkedIn: linkedin.com/in/shivkumar-maykar`
  },

  skills: {
    description: 'List technical skills',
    fn: () =>
      `HTML
CSS
JavaScript
React
Tailwind Css
Git
GitHub`
  },

  projects: {
    description: 'Show projects',
    fn: () =>
      `1. Personal Portfolio
2. Notes App
3. Spotify Integration
4. E-Commerce Frontend`
  },

  



  resume: {
    description: 'Resume information',
    fn: () =>
      `Resume available in the Resume section of this portfolio.`
  },

  user: {
    description: 'Display current user',
    fn: () => 'shivkumarmaykar'
  },

  date: {
    description: 'Display Current date and time',
    fn: () => new Date().toString()
  },
}
  return (
    <MacWindow windowName={windowName} setWindowstate={setWindowstate}>
        <div className="cli-window">
            <ConsoleTerminal
                commands={data}
                welcomeMessage={'Welcome  to my portfolio terminal! Type "help" to begin.'}
                promptLabel={'shivkumarmaykar:~$'}
                promptLabelStyle={{ color: '#00ff00' }}
            />
        </div>
    </MacWindow>
  )
}

export default Cli
