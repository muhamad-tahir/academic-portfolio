"use client";

import { PageSection } from "@/components/PageSection";
import { motion } from "framer-motion";
import { useState } from "react";

type PublicationStatus =
  | "Published"
  | "Accepted"
  | "Submitted"
  | "In Progress";

type PublicationCategory = "Conference" | "Journal";

type PublicationFilter =
  | "All"
  | "Featured"
  | "Accepted"
  | "Submitted"
  | "Conference"
  | "Journal";

type PublicationLink = {
  label: string;
  url: string;
};

type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  status: PublicationStatus;
  category: PublicationCategory;
  featured: boolean;
  links?: PublicationLink[];
};

const publications: Publication[] = [
  {
    title:
      "Design Considerations for Search Coils Used for Stray Flux Monitoring of Rotating Machines",
    authors: [
      "Muhammad Tahir",
      "Sungwoo Choe",
      "Seungmin Shin",
      "Changhoon Song",
      "Seungjun Cha",
      "Carlos A. Platero Lim",
      "Chaewoong Lim",
      "Sang Bin Lee",
    ],
    venue: "IEEE ECCE",
    year: "2026",
    status: "Accepted",
    category: "Conference",
    featured: true,
    links: [
  {
    label: "Paper",
    url: "#",
  },
  {
    label: "PDF",
    url: "/papers/Search-Coil-Design-ECCE-2026.pdf",
  },
],
  },

  {
    title:
      "Yoke Flux Measurement in Induction Motors for Fault Detection and Energy Harvesting",
    authors: [
      "Sungwoo Choe",
      "Muhammad Tahir",
      "Chaewoong Lim",
      "Sang Bin Lee",
    ],
    venue: "IEEE ECCE",
    year: "2026",
    status: "Accepted",
    category: "Conference",
    featured: true,
   links: [
  {
    label: "Paper",
    url: "#",
  },
  {
    label: "PDF",
    url: "/papers/Yoke-Flux-ECCE-2026.pdf",
  },
],
  },

  {
    title:
      "Solar-Powered Smart Grids: Optimizing Three-Phase Net Metering for Next-Generation Energy Systems",
    authors: [
      "Waleed Zubair",
      "Muhammad Luqman Khan",
      "Mah E Kinaan",
      "Basit Ahmad",
      "Muhammad Tahir",
      "Amir Shahzad",
    ],
    venue: "Dialogue Social Science Review (DSSR)",
    year: "2025",
    status: "Published",
    category: "Journal",
    featured: false,
  links: [
  {
    label: "Paper",
    url: "https://dialoguesreview.com/index.php/2/article/view/398?articlesBySameAuthorPage=1",
  },
  {
    label: "PDF",
    url: "/papers/Solar-Smart-Grid.pdf",
  },
],
  },

  {
    title:
      "Design Considerations for Search Coils Used for Stray Flux Monitoring of Rotating Machines",
    authors: [
      "Muhammad Tahir",
      "Sungwoo Choe",
      "Seungmin Shin",
      "Changhoon Song",
      "Seungjun Cha",
      "Carlos A. Platero Lim",
      "Chaewoong Lim",
      "Sang Bin Lee",
    ],
    venue: "",
    year: "2026",
    status: "In Progress",
    category: "Journal",
    featured: false,
    links: [],
  },

  {
    title:
      "Yoke Flux Measurement in Induction Motors for Fault Detection and Energy Harvesting",
    authors: [
      "Sungwoo Choe",
      "Muhammad Tahir",
      "Chaewoong Lim",
      "Sang Bin Lee",
    ],
    venue: "",
    year: "2026",
    status: "In Progress",
    category: "Journal",
    featured: false,
    links: [],
  },
];

const mainFilters: PublicationFilter[] = [
  "All",
  "Featured",
  "Accepted",
  "Submitted",
];

const categoryFilters: PublicationFilter[] = [
  "Conference",
  "Journal",
];

function PublicationAuthors({ authors }: { authors: string[] }) {
  return (
    <p className="mt-2 flex flex-wrap text-xs leading-relaxed text-[#90aa98] transition-colors duration-300 dark:text-[#8fa995]">
      {authors.map((author, index) => {
        const isMyName = author === "Muhammad Tahir";
        const isLastAuthor = index === authors.length - 1;

        return (
          <span key={`${author}-${index}`}>
            <span
              className={
                isMyName
                  ? "font-semibold text-[#1a3520] transition-colors duration-300 dark:text-[#e4eee6]"
                  : "text-[#90aa98] transition-colors duration-300 dark:text-[#8fa995]"
              }
            >
              {author}
            </span>

            {!isLastAuthor && (
              <span className="mr-1 text-[#90aa98] transition-colors duration-300 dark:text-[#8fa995]">
                ,{" "}
              </span>
            )}
          </span>
        );
      })}
    </p>
  );
}

function FilterButton({
  filter,
  activeFilter,
  onClick,
}: {
  filter: PublicationFilter;
  activeFilter: PublicationFilter;
  onClick: (filter: PublicationFilter) => void;
}) {
  const isActive = activeFilter === filter;

  return (
    <button
      type="button"
      onClick={() => onClick(filter)}
      aria-pressed={isActive}
      className={`rounded-full border px-4 py-2 font-mono text-[9px] uppercase tracking-wide transition-all duration-300 ${
        isActive
          ? "border-[#1a3520] bg-[#1a3520] text-white shadow-sm dark:border-[#9fc5a7] dark:bg-[#9fc5a7] dark:text-[#07120a]"
          : "border-transparent bg-transparent text-[#4f7057] hover:border-[#b7cdbb] hover:bg-white hover:text-[#1a3520] dark:text-[#9ab49f] dark:hover:border-[#4c6852] dark:hover:bg-[#16251a] dark:hover:text-white"
      }`}
    >
      {filter}
    </button>
  );
}

function PublicationRow({
  publication,
  index,
}: {
  publication: Publication;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
      }}
      className="group grid grid-cols-[32px_1fr] gap-x-5 border-t border-[#c0d4c2]/50 py-8 transition-colors duration-300 dark:border-[#29412f] md:grid-cols-[40px_165px_1fr] md:gap-x-8"
    >
      {/* Paper number */}
      <span className="pt-1 font-mono text-[10px] text-[#b1c8b5] transition-colors duration-300 dark:text-[#66816d]">
        {number}
      </span>

      {/* Venue and status on desktop */}
      <div className="hidden pt-1 md:block">
        {publication.venue && (
          <p className="font-mono text-[10px] tracking-wide text-[#7f9e87] transition-colors duration-300 dark:text-[#9ab49f]">
            {publication.venue} &apos;{publication.year.slice(-2)}
          </p>
        )}

        <p
          className={`font-mono text-[10px] text-[#9ab49f] transition-colors duration-300 dark:text-[#718c77] ${
            publication.venue ? "mt-2" : ""
          }`}
        >
          · {publication.status}
        </p>
      </div>

      {/* Paper information */}
      <div className="col-start-2 md:col-start-3">
        {/* Venue and status on mobile */}
        <div className="mb-3 md:hidden">
          {publication.venue && (
            <p className="font-mono text-[10px] tracking-wide text-[#7f9e87] transition-colors duration-300 dark:text-[#9ab49f]">
              {publication.venue} &apos;{publication.year.slice(-2)}
            </p>
          )}

          <p
            className={`font-mono text-[10px] lowercase text-[#9ab49f] transition-colors duration-300 dark:text-[#718c77] ${
              publication.venue ? "mt-1" : ""
            }`}
          >
            · {publication.status}
          </p>
        </div>

        <h3 className="max-w-4xl text-sm font-semibold leading-snug text-[#1a3520] transition-colors duration-300 group-hover:text-[#2d5035] dark:text-[#e4eee6] dark:group-hover:text-white md:text-[14px]">
          {publication.title}
        </h3>

        <PublicationAuthors authors={publication.authors} />

        {publication.links && publication.links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-5">
            {publication.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] lowercase text-[#66816d] underline decoration-[#b8cdbb] underline-offset-4 transition-colors duration-300 hover:text-[#1a3520] hover:decoration-[#1a3520] dark:text-[#9ab49f] dark:decoration-[#4c6852] dark:hover:text-white dark:hover:decoration-white"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function Publications() {
  const [activeFilter, setActiveFilter] =
    useState<PublicationFilter>("All");

  const [showAllPublications, setShowAllPublications] =
    useState(false);

  const filteredPublications = publications.filter((publication) => {
    if (activeFilter === "All") {
      return publication.status !== "In Progress";
    }

    if (activeFilter === "Featured") {
      return (
        publication.category === "Conference" &&
        publication.featured
      );
    }

    if (activeFilter === "Conference" || activeFilter === "Journal") {
      return publication.category === activeFilter;
    }

    return publication.status === activeFilter;
  });

  const visiblePublications = showAllPublications
    ? filteredPublications
    : filteredPublications.slice(0, 2);

  const hasMorePublications = filteredPublications.length > 2;

  const handleFilterChange = (filter: PublicationFilter) => {
    setActiveFilter(filter);
    setShowAllPublications(false);
  };

  return (
    <PageSection
      id="publications"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      {/* Headings */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-4"
      >
        <p className="mb-4 ml-19 font-mono text-[10px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
          Publications
        </p>

        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Research Papers
          </h2>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Conference and Journal */}
        <div className="w-fit rounded-full bg-[#eef5ef] p-1.5 shadow-sm ring-1 ring-[#dce8de] transition-colors duration-300 dark:bg-[#101f14] dark:ring-[#29412f]">
          <div className="flex flex-wrap gap-1">
            {categoryFilters.map((filter) => (
              <FilterButton
                key={filter}
                filter={filter}
                activeFilter={activeFilter}
                onClick={handleFilterChange}
              />
            ))}
          </div>
        </div>

        {/* All, Featured, Accepted and Submitted */}
        <div className="w-fit rounded-full bg-[#eef5ef] p-1.5 shadow-sm ring-1 ring-[#dce8de] transition-colors duration-300 dark:bg-[#101f14] dark:ring-[#29412f]">
          <div className="flex flex-wrap gap-1">
            {mainFilters.map((filter) => (
              <FilterButton
                key={filter}
                filter={filter}
                activeFilter={activeFilter}
                onClick={handleFilterChange}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Publication list */}
      {filteredPublications.length > 0 ? (
        <>
          <div className="border-b border-[#c0d4c2]/50 transition-colors duration-300 dark:border-[#29412f]">
            {visiblePublications.map((publication, index) => (
              <PublicationRow
                key={`${publication.category}-${publication.title}`}
                publication={publication}
                index={index}
              />
            ))}
          </div>

          {/* Show All / Show Less */}
          {hasMorePublications && (
            <button
              type="button"
              aria-expanded={showAllPublications}
              onClick={() =>
                setShowAllPublications((previousValue) => !previousValue)
              }
              className="flex w-full items-center justify-between border-b border-[#c0d4c2]/50 py-8 font-mono text-[10px] uppercase tracking-[0.25em] text-[#7f9e87] transition-colors duration-300 hover:text-[#1a3520] dark:border-[#29412f] dark:text-[#8fa995] dark:hover:text-white"
            >
              <span>
                {showAllPublications
                  ? "↑ SHOW LESS"
                  : "SHOW ALL PUBLICATIONS"}
              </span>

              {!showAllPublications && (
                <span className="text-[#b1c8b5] transition-colors duration-300 dark:text-[#66816d]">
                  {filteredPublications.length - 3} more
                </span>
              )}
            </button>
          )}
        </>
      ) : (
        <p className="border-y border-[#c0d4c2]/50 py-10 text-sm text-[#7f9e87] transition-colors duration-300 dark:border-[#29412f] dark:text-[#9ab49f]">
          No publications are available under this category.
        </p>
      )}
    </PageSection>
  );
}