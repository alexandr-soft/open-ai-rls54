import React from 'react'
import Chatbox from '../components/Chatbox'

function Jsbot() {
  return (
    <div className='container'>
      <div className="page-header fade-in">
        <h1 className="page-title">JavaScript Bot</h1>
        <p className="page-subtitle">
          Get help with JavaScript programming, debugging, and best practices.
          Our AI assistant is here to guide you through your coding journey.
        </p>
      </div>
      <Chatbox />
    </div>
  )
}

export default Jsbot
