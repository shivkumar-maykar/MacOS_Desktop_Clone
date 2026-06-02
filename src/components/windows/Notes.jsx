
import React from 'react'
import Markdown from 'react-markdown'
import { useEffect,useState } from 'react'
import MacWindow from './MacWindow'
import './notes.scss'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const Notes = ({windowName,setWindowstate}) => {

    const [markdown, setMarkdown] = useState(null)

    useEffect(()=>{
        fetch('/note.txt')
        .then(res => res.text())
        .then(text => setMarkdown(text))
    },[])


  return (
    <MacWindow windowName={windowName} setWindowstate={setWindowstate}>
        <div className="note-window">
            {markdown? <SyntaxHighlighter language='typescript' style={atelierDuneDark}>{markdown} </SyntaxHighlighter> : <p>Loading....</p>}
        </div>
    </MacWindow>
  )
}

export default Notes
