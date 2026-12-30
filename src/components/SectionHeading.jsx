import React from "react";
import Reveal from "./Reveal";

// Header shared by the home page sections: number, title, introduction.
export default function SectionHeading({ index, title, intro }) {
  return (
    <Reveal className="section-heading">
      <span className="section-heading__index">{index}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}
