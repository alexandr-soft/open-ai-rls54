import React from "react";
import Asking from "../components/Asking";

function Ask() {
  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title">Ask Anything</h1>
        <p className="page-subtitle">
          Have a question? Ask our AI assistant anything and get intelligent,
          helpful responses on any topic.
        </p>
      </div>
      <Asking />
    </div>
  );
}

export default Ask;
