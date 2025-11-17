import React, { useRef } from "react";

export default function RenderBox({ name, children }) {
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  return (
    <div className="render-box">
      <div className="render-header">
        <span className="render-name">{name}</span>
        <span className="render-count">renders: {renderCountRef.current}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}
