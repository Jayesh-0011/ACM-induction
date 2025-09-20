import React from "react";
import "./InfiniteScroll.css";

const InfiniteScroll = () => {
  return (
    <div className="scroll-container my-0">
      {/* Track with two identical contents */}
      <div className="scroll-track">
        <div className="scroll-content">
          <span className="p-2 mx-4">🚀 Internships</span>
          <span className="p-2 mx-4">💼 Companies</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>
          <span className="p-2 mx-4">📈 Future Ready</span>
        </div>
        <div className="scroll-content">
          <span className="p-2 mx-4">🚀 Internships</span>
          <span className="p-2 mx-4">💼 Companies</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>
          <span className="p-2 mx-4">🌍 Career Growth</span>

        </div>
      </div>
    </div>
  );
};

export default InfiniteScroll;
