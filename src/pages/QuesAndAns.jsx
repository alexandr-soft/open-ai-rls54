import React from "react";
import Answer from "../components/Answer";

function QuesAndAns() {
  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title">Q&A Assistant</h1>
        <p className="page-subtitle">
          Get answers to your questions with our intelligent Q&A system.
          Ask questions and receive detailed, accurate responses.
        </p>
      </div>
      <Answer />
    </div>
  );
}

export default QuesAndAns;
