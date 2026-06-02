import React from 'react'
import './dock.scss'

const Dock = ({windowstate , setWindowstate}) => {
  return (
    <footer className='dock'>


      <div className="icon-wrapper">
        <h3 className='icon-name'>Terminal</h3>
        <div onClick={ () => {setWindowstate( state => ({...state , cli:true}) )}} 
        className="icon cli">
          <img src="../doc-icons/cli.svg" alt="" />
        </div>

      </div>

      <div className="icon-wrapper">
        <h3 className='icon-name'>Spotify</h3>
        <div onClick={ () => {setWindowstate( state => ({...state , spotify:true}) )}} 
         className="icon spotify"><img src="../doc-icons/spotify.svg" alt="" /></div>

      </div>

      <div className="icon-wrapper">
        <h3 className='icon-name'>Demo Projects Dashboard</h3>
         <div onClick={ () => {setWindowstate( state => ({...state , github:true}) )}} 
        className="icon github" ><img src="../doc-icons/github.svg" alt="" /></div>

      </div>

      <div className="icon-wrapper">
        <h3 className='icon-name'>Pdf Viewer</h3>
        <div onClick={ () => {setWindowstate( state => ({...state , resume:true}) )}} 
        className="icon pdf"><img src="../doc-icons/pdf.svg" alt="" /></div>

      </div>

      <div className="icon-wrapper">
        <h3 className='icon-name'>Txt Viewer</h3>
        <div onClick={ () => {setWindowstate( state => ({...state , note:true}) )}} 
        className="icon note"><img src="../doc-icons/note.svg" alt="" /></div>

      </div>

        <div className="icon-wrapper">
          <h3 className='icon-name'>Links</h3>
          <div onClick={ ()=>{window.open("https://www.linkedin.com/in/shivkumar-maykar/","_blank")} }
         className="icon link"><img src="../doc-icons/link.svg" alt="" /></div>

        </div>
        

         <div className="icon-wrapper">
          <h3 className='icon-name'>Mail</h3>
          <div onClick={ ()=>{window.open("mailto:24113038@pvgcoet.ac.in","_blank")} }
        className="icon mail"><img src="../doc-icons/mail.svg" alt="" /></div>

         </div>

          <div className='icon-wrapper'>
            <h3 className='icon-name'>Calender</h3>
            <div onClick={ ()=>{window.open("https://calendar.google.com/calendar/u/0/r?pli=1","_blank")} }
        className="icon calender"><img src="../doc-icons/calender.svg" alt="" /></div>

          </div>

       
    </footer>
  )
}

export default Dock
