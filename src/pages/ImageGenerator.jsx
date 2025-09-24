import React from 'react'
import GenerateImage from '../components/GenerateImage'

function ImageGenerator() {
  return (
    <div className='container'>
      <div className="page-header fade-in">
        <h1 className="page-title">AI Image Generator</h1>
        <p className="page-subtitle">
          Create stunning images with the power of artificial intelligence.
          Simply describe what you want to see and watch AI bring your vision to life.
        </p>
      </div>
      <GenerateImage />
    </div>
  )
}

export default ImageGenerator
