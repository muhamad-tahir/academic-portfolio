"use client";

import { PageSection } from "@/components/PageSection";
import { motion } from "framer-motion";

type Award = {
  date: string;
  title: string;
  certificate?: string;
};

const awards: Award[] = [
  {
    date: "Nov 2026",
    title:
      "Selected for the Brain Korea 21 (BK21) Long-Term Overseas Research Training Program",
  },
  {
    date: "Sept 2025",
    title:
      "Recipient of the Fully Funded Korea University–SK Global Scholarship, Sponsored by SK hynix",
    certificate: "/certificates/SK-Global-Scholarship-Certificate.pdf",
  },
  {
    date: "Aug 2020",
    title: "Government of AJK Nomination for NED University Admission",
  },
];

function AwardItem({
  award,
  index,
}: {
  award: Award;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
      }}
      className="grid grid-cols-[90px_1fr] items-start gap-x-6 py-5 md:grid-cols-[150px_1fr] md:gap-x-8"
    >
      {/* Date */}
      <p className="font-mono text-[10px] tracking-wide text-[#7f9e87] transition-colors duration-300 dark:text-[#9ab49f]">
        [{award.date}]
      </p>

      {/* Award title */}
      <p className="text-[14px] leading-relaxed text-[#1a3520] transition-colors duration-300 dark:text-[#e4eee6] md:text-[15px]">
        {award.title}
        {award.certificate && (
          <>
            {" "}
           <a
           href={award.certificate}
           target="_blank"
           rel="noopener noreferrer"
           className="font-bold"
           >
            [Certificate]
           </a>
          </>
        )}
      </p>
    </motion.div>
  );
}

export function Awards() {
  return (
    <PageSection
      id="awards"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="mb-4 ml-32 font-mono text-[10px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
          Honors
        </p>

        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Awards and Recognition
          </h2>
        </div>
      </motion.div>

      {/* Awards list */}
      <div className="border-y border-[#c0d4c2]/50 transition-colors duration-300 dark:border-[#29412f]">
        {awards.map((award, index) => (
          <AwardItem
            key={`${award.date}-${index}`}
            award={award}
            index={index}
          />
        ))}
      </div>
    </PageSection>
  );
}