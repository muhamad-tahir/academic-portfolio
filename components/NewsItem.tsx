"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NewsItemProps {
  date: string;
  content: ReactNode;
  index: number;
}

export function NewsItem({
  date,
  content,
  index,
}: NewsItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
      }}
      className="grid grid-cols-[90px_1fr] items-start gap-x-6 border-b border-[#c0d4c2]/50 py-5 last:border-b-0 md:grid-cols-[150px_1fr] md:gap-x-8"
    >
      {/* Date */}
      <p className="font-mono text-[10px] tracking-wide text-[#7f9e87] dark:text-[#9ab49f]">
        [{date}]
      </p>

      {/* Content */}
      <div className="text-[14px] leading-relaxed text-[#1a3520] dark:text-[#e4eee6] md:text-[15px]">
      {content}
      </div>
    </motion.div>
  );
}