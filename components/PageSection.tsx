
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PageSectionProps {
  id: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function PageSection({
  id,
  title,
  children,
  className,
}: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "w-full border-b border-[#c0d4c2]/50 py-10 last:border-0 md:py-20",
        className
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        {title && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex items-center gap-4"
          >
            <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

            <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
              {title}
            </h2>
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}
