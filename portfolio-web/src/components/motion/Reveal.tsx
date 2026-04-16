"use client";

import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";

export function Reveal({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{
  className?: string;
  delay?: number;
}>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

