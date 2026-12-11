"use client";

import { PageSection } from "@/components/PageSection";
import { NewsItem } from "@/components/NewsItem";
import { motion } from "framer-motion";
import { useState } from "react";

const newsItems = [
  {
    date: "Nov 2026",
    content: (
      <>
        Selected for the{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          Brain Korea 21 (BK21) Long-Term Overseas Research Training Program
        </span>{" "}
        for a research visit to{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          Universitat Politècnica de València (UPV), Spain
        </span>.
      </>
    ),
  },

  {
    date: "May 2026",
    content: (
      <>
        Paper accepted at{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          IEEE ECCE 2026
        </span>
        :{" "}
        <span>
          “Design Considerations for Search Coils Used for Stray Flux
          Monitoring of Rotating Machines”
        </span>.{" "}
        <a
          href="/presentations/ECCE-2026-Search-Coils.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold"
        >
          [Presentation]
        </a>
      </>
    ),
  },

  {
    date: "May 2026",
    content: (
      <>
        Paper accepted at{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          IEEE ECCE 2026
        </span>
        :{" "}
        <span>
          “Yoke Flux Measurement in Induction Motors for Fault Detection
          and Energy Harvesting”
        </span>.{" "}
        <a
          href="/presentations/ECCE-2026-Yoke-Flux.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold"
        >
          [Presentation]
        </a>
      </>
    ),
  },

  {
    date: "Sep 2025",
    content: (
      <>
        Joined the{" "}
        <a
          href="https://home.eecs.korea.ac.kr/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1a3520] hover:text-[#2d5035] no-underline dark:text-[#e4eee6]"
        >
          Electrical Energy Conversion Systems Laboratory (EECSL)
        </a>{" "}
        at{" "}
        <a
          href="https://www.korea.edu/sites/en/index.do"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1a3520] hover:text-[#2d5035] no-underline dark:text-[#e4eee6]"
        >
          Korea University
        </a>.
      </>
    ),
  },

  {
    date: "Sep 2025",
    content: (
      <>
        Started the M.S. program in Electrical and Computer Engineering.
      </>
    ),
  },

  {
    date: "Jun 2025",
    content: (
      <>
        Selected as a recipient of the{" "}
        <a
          href="https://graduate2.korea.ac.kr/scholarship/skscholarships.html"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1a3520] hover:text-[#2d5035] no-underline dark:text-[#e4eee6]"
        >
          Korea University–SK Global Scholarship
        </a>{" "}
        to pursue a fully funded two-year M.S. degree.
      </>
    ),
  },

  {
    date: "Oct 2024",
    content: (
      <>
        Graduated with a B.E. in Electrical Engineering from{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          NED University of Engineering & Technology
        </span>.
      </>
    ),
  },

  {
    date: "Jul 2024",
    content: (
      <>
        Successfully defended the B.E. Electrical Engineering Final-Year Design
        Project at{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          NED University of Engineering & Technology
        </span>.
      </>
    ),
  },

  {
    date: "Aug 2020",
    content: (
      <>
        Nominated by the{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          Government of AJK
        </span>{" "}
        for admission to{" "}
        <span className="font-semibold text-[#1a3520] dark:text-[#e4eee6]">
          NED University of Engineering & Technology
        </span>.
      </>
    ),
  },
];

export function NewsSection() {
  const [showAllNews, setShowAllNews] = useState(false);

  const visibleNews = showAllNews
    ? newsItems
    : newsItems.slice(0, 6);

  const hasMoreNews = newsItems.length > 6;
  const hiddenNewsCount = newsItems.length - 6;

  return (
    <PageSection
      id="news"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="mb-4 ml-10 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7f9e87]">
          Latest
        </p>

        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] dark:bg-[#29412f]" />

          <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] dark:text-[#7f9e87]">
            News
          </h2>
        </div>
      </motion.div>

      {/* Timeline */}
      <div
        id="news-list"
        className="border-y border-[#c0d4c2]/50 dark:border-[#29412f]"
      >
        {visibleNews.map((item, index) => (
          <NewsItem
            key={index}
            date={item.date}
            content={item.content}
            index={index}
          />
        ))}
      </div>

      {/* Show more / show less */}
      {hasMoreNews && (
        <button
          type="button"
          onClick={() => setShowAllNews((previous) => !previous)}
          aria-expanded={showAllNews}
          aria-controls="news-list"
          className="flex w-full items-center justify-between border-b border-[#c0d4c2]/50 py-8 font-mono text-[10px] uppercase tracking-[0.25em] text-[#7f9e87] transition-colors duration-300 hover:text-[#1a3520] dark:border-[#29412f] dark:text-[#8fa995] dark:hover:text-white"
        >
          <span>
            {showAllNews ? "↑ SHOW LESS" : "SHOW MORE"}
          </span>

          {!showAllNews && (
            <span className="text-[#b1c8b5] transition-colors duration-300 dark:text-[#66816d]">
              {hiddenNewsCount} more
            </span>
          )}
        </button>
      )}
    </PageSection>
  );
}