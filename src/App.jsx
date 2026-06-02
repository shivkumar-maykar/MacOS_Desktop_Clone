import React from 'react'
import { useState } from 'react'
import './App.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/windows/Github'
import Notes from './components/windows/Notes'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Cli from './components/windows/Cli'

const App = () => {
  const [windowstate, setWindowstate] = useState( {
    github:false,
    note:false,
    resume:false,
    spotify:false,
    cli:false
  } )

  return (
    <main>
      <Nav/>
      <Dock windowstate={windowstate} setWindowstate={setWindowstate} />

      {windowstate.cli && <Cli windowName='cli' setWindowstate={setWindowstate}/>}
      {windowstate.spotify && <Spotify windowName='spotify' setWindowstate={setWindowstate}/>}
      {windowstate.github && <Github windowName='github' setWindowstate={setWindowstate} />}
      {windowstate.resume && <Resume windowName='resume' setWindowstate={setWindowstate}/>}
      {windowstate.note && <Notes windowName='note' setWindowstate={setWindowstate}/>}
      
      
      
    </main>
  )
}

export default App
