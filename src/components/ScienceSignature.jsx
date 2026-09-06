import React from "react";
import "../styles/science-signature.css";

export default function ScienceSignature({ variant }) {
  return (
    <div
      className={`science-signature science-signature--${variant}`}
      aria-hidden="true"
    >
      <img
        src="/img/dna-molecular-signature.svg"
        alt=""
        width="480"
        height="900"
      />
    </div>
  );
}
