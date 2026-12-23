"use client";

import { motion } from "framer-motion";
import { DURATION, EDITORIAL_EASE } from "./constants";

export function HairlineRule({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: DURATION.draw, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left bg-hairline ${className}`}
    />
  );
}
