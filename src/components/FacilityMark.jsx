import React from "react";
import "../styles/facility-mark.css";

export default function FacilityMark({ variant }) {
  return (
    <div className={`facility-mark facility-mark--${variant}`} aria-hidden="true">
      <img src="/umbrella-logo.png" alt="" width="140" height="140" />
    </div>
  );
}
