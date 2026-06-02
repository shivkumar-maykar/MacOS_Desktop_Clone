import React from 'react'
import { Rnd } from 'react-rnd'
import './windows.scss'

const MacWindow = ({children , width='45vw' , height='50vh' , setWindowstate , windowName}) => {
  return (
    <Rnd
        default={{
            height:height,
            width:width,
            x:450,
            y:170
        }
        }
    >
        <div className="window">

            <div className="nav">

                <div className="dots">
                    <div onClick={() => {setWindowstate( state => ({...state , [windowName]:false}) )}}
                    className="dot red">
                        <img src="../../close-line.svg" alt="" />
                    </div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>
                <div className="title">
                    <p>shivkumarmaykar - zsh</p>
                </div>

            </div>

            <div className="main-content">
                {children}
            </div>

        </div>
    </Rnd>
  )
}

export default MacWindow
