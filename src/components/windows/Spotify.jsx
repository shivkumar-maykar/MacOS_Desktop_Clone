import React from 'react'
import MacWindow from './MacWindow'
import './spotify-window.scss'

const Spotify = ({windowName,setWindowstate}) => {
  return (
    <MacWindow width='30vw' windowName={windowName} setWindowstate={setWindowstate}>
        <div className='spotify-window'>
            <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/artist/4ITkqBlf5eoVCOFwsJCnqo?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowfullscreen='' allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
    </MacWindow>
  )
}

export default Spotify
