import React from "react";
import MeasureComplexity from "../components/MeasureComplexity";

function Complexity() {
  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title">Code Complexity Analyzer</h1>
        <p className="page-subtitle">
          Analyze the complexity of your code and get insights on maintainability,
          readability, and potential improvements.
        </p>
      </div>
      <MeasureComplexity />
    </div>
  );
}

export default Complexity;
