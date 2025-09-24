import React from "react";
import GeneratingCode from "../components/GeneratingCode";

function Sql() {
  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title">SQL Translator</h1>
        <p className="page-subtitle">
          Translate natural language queries into SQL code.
          Describe what you want to query and get the corresponding SQL syntax.
        </p>
      </div>
      <GeneratingCode />
    </div>
  );
}

export default Sql;
