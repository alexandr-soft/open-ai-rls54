import React from 'react'
import BugFixing from '../components/BugFixing'

function BugFixer() {
  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title">Bug Fixer</h1>
        <p className="page-subtitle">
          Debug your code with AI assistance. Paste your code and describe the issue,
          and our AI will help you identify and fix bugs quickly.
        </p>
      </div>
      <BugFixing />
    </div>
  )
}

export default BugFixer
