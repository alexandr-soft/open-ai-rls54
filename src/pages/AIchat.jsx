import React from 'react'
import AIChatting from '../components/AIChatting'

function AIchat() {
  return (
    <div className='container'>
      <div className="page-header fade-in">
        <h1 className="page-title">AI Tutor</h1>
        <p className="page-subtitle">
          Get personalized help and learning assistance from our AI tutor.
          Ask questions, get explanations, and learn at your own pace.
        </p>
      </div>
      <AIChatting />
    </div>
  )
}

export default AIchat
