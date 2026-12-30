import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// Fades a block in, moving up, when it enters the screen.
// Disabled if the user asked the system for less motion.
export default function Reveal({ children, delay = 0, as = "div", ...props }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      {...props}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </Tag>
  );
}
