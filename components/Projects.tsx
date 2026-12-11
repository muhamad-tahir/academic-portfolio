
"use client";

import { PageSection } from "@/components/PageSection";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FileText } from "lucide-react";
import { SiGithub } from "react-icons/si";

type ProjectLink = {
  label: string;
  url: string;
  kind: "github" | "pdf";
};

type Project = {
  title: string;
  description: string;
  keywords: string[];
  links?: ProjectLink[];
};

const projects: Project[] = [
  {
    title:
      "Induction Motor Modeling and Closed-Loop V/f Speed Control",
    description:
      "Modeled an induction motor using Clarke and Park transformations and implemented closed-loop V/f speed control in MATLAB/Simulink. Evaluated speed regulation, electromagnetic torque, and phase-current responses under load disturbances.",
    keywords: [
      "MATLAB/Simulink",
      "Induction Machines",
      "V/f Control",
      "Clarke–Park Transformations",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/induction-motor-vf-control", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/Induction-Motor-VF-Control.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
  {
    title:
      "Simulation of a DC Motor Drive and a Resonant Wireless Power Transfer System",
    description:
      "Modeled DC motor current and speed control and sized resonant capacitors for a 100 kHz LCL–LC wireless power transfer system. Investigated dynamic drive performance and coil waveforms under different magnetic coupling conditions.",
    keywords: [
      "MATLAB/Simulink",
      "DC Motor Drives",
      "Wireless Power Transfer",
      "Resonant Circuits",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/dc-motor-drive-and-wpt", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/DC-Motor-Drive-WPT.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
  {
    title:
      "Sensorless V/f Control and Stabilization of a Permanent-Magnet Synchronous Motor",
    description:
      "Implemented sensorless V/f control of an inverter-fed PMSM using stator current measurements. Investigated the effectiveness of a power-based frequency stabilization loop in suppressing rotor-speed oscillations.",
    keywords: [
      "MATLAB/Simulink",
      "PMSM",
      "Sensorless Control",
      "Drive Stabilization",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/sensorless-pmsm-control", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/Sensorless-PMSM-Control.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
  {
    title:
      "Three-Phase Inverter Modulation Using SVPWM, DPWM30, and Holtz Overmodulation",
    description:
      "Implemented SVPWM and DPWM30 using offset modulation and applied Holtz overmodulation. Compared inverter voltage waveforms across linear modulation, overmodulation, and six-step operating regions.",
    keywords: [
      "MATLAB/Simulink",
      "SVPWM",
      "DPWM30",
      "Holtz Overmodulation",
      "Power Electronics",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/three-phase-inverter-modulation", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/Three-Phase-Inverter.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
  {
    title: "Digital Waveform Generator Design",
    description:
      "Developed an Arduino-based digital waveform generator using an AD9833 direct digital synthesis chip. Integrated frequency adjustment and an LCD interface, and experimentally verified sine, triangular, and square waveforms.",
    keywords: [
      "Arduino",
      "ATmega328P",
      "AD9833",
      "SPI",
      "Embedded Systems",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/digital-waveform-generator", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/Digital-Waveform-Generator.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
  {
    title:
      "MATLAB-Based Power System Fault Analysis and Classification",
    description:
      "Developed a MATLAB tool for classifying symmetrical and unsymmetrical power system faults using voltage and current phasors. Analyzed positive-, negative-, and zero-sequence components to distinguish fault signatures.",
    keywords: [
      "MATLAB",
      "Fault Classification",
      "Symmetrical Components",
      "Power Systems",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/power-system-fault-analysis", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/Power-System-Fault-Analysis.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
  {
    title:
      "Power-Generating Station Design and Load Profile Management",
    description:
      "Developed a MATLAB GUI for regional load profile analysis and generation technology assessment. Evaluated hydroelectric and diesel generation alternatives and sized a 6.2 MW diesel power station.",
    keywords: [
      "MATLAB GUI",
      "Load Profile Analysis",
      "Generation Planning",
      "Power Systems",
    ],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/muhamad-tahir/power-station-design", // Replace with actual GitHub URL
        kind: "github",
      },
      {
        label: "View Project Report",
        url: "/reports/Power-Station-Design.pdf", // Replace with actual PDF URL
        kind: "pdf",
      },
    ],
  },
];

function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: 0.4,
        delay: index * 0.04,
      }}
      className="group grid grid-cols-[32px_1fr] gap-x-5 border-t border-[#c0d4c2]/50 py-8 transition-colors duration-300 dark:border-[#29412f] md:grid-cols-[40px_165px_1fr] md:gap-x-8"
    >
      {/* Project number */}
      <span className="ml-16 pt-1 font-mono text-[10px] text-[#b1c8b5] transition-colors duration-300 dark:text-[#66816d]">
        {projectNumber}
      </span>

      {/* Empty desktop column to preserve original alignment */}
      <div
        aria-hidden="true"
        className="hidden md:block"
      />

      {/* Project information */}
      <div className="col-start-2 md:col-start-3">

        {/* Project title */}
        <h3 className="max-w-4xl text-[14px] font-semibold leading-snug text-[#1a3520] transition-colors duration-300 group-hover:text-[#2d5035] dark:text-[#e4eee6] dark:group-hover:text-white">
          {project.title}
        </h3>

        {/* Project description */}
        <p className="mt-3 max-w-3xl text-xs leading-[1.85] text-[#526b58] transition-colors duration-300 dark:text-[#a5bba9] md:text-sm">
          {project.description}
        </p>

        {/* Technical keyword tags */}
        <div className="mt-4 flex max-w-4xl flex-wrap items-center gap-2">
          {project.keywords.map((keyword) => (
            <span
              key={keyword}
              className="rounded-lg bg-[#e5eee6] px-2.5 py-1 text-[10px] font-medium text-[#36553d] transition-colors duration-300 dark:bg-[#1b3020] dark:text-[#b5cdb9]"
            >
              {keyword}
            </span>
          ))}
        </div>

        {/* GitHub and PDF links */}
        {project.links && project.links.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url === "#" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-disabled={link.url === "#"}
                onClick={(event) => {
                  if (link.url === "#") {
                    event.preventDefault();
                  }
                }}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#66816d] underline decoration-[#b8cdbb] underline-offset-4 transition-colors duration-300 hover:text-[#1a3520] hover:decoration-[#1a3520] dark:text-[#9ab49f] dark:decoration-[#4c6852] dark:hover:text-white dark:hover:decoration-white"
              >
                {link.kind === "github" ? (
                  <SiGithub
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <FileText
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                )}

                <span>{link.label} ↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleProjects = showAllProjects
    ? projects
    : projects.slice(0, 3);

  const hiddenProjectsCount = projects.length - 3;
  const hasMoreProjects = projects.length > 3;

  const handleToggleProjects = () => {
    setShowAllProjects((previousValue) => !previousValue);
  };

  return (
    <PageSection
      id="projects"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="mb-4 ml-14 font-mono text-[10px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
          Projects
        </p>

        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Academic
          </h2>
        </div>
      </motion.div>

      {/* Project list */}
      <div
        id="academic-project-list"
        className="border-b border-[#c0d4c2]/50 transition-colors duration-300 dark:border-[#29412f]"
      >
        <AnimatePresence initial={false}>
          {visibleProjects.map((project, index) => (
            <ProjectRow
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Show all / show less */}
      {hasMoreProjects && (
        <button
          type="button"
          onClick={handleToggleProjects}
          aria-expanded={showAllProjects}
          aria-controls="academic-project-list"
          className="flex w-full items-center justify-between border-b border-[#c0d4c2]/50 py-8 font-mono text-[10px] uppercase tracking-[0.25em] text-[#7f9e87] transition-colors duration-300 hover:text-[#1a3520] dark:border-[#29412f] dark:text-[#8fa995] dark:hover:text-white"
        >
          <span>
            {showAllProjects ? "↑ SHOW LESS" : "SHOW ALL PROJECTS"}
          </span>

          {!showAllProjects && (
            <span className="text-[#b1c8b5] transition-colors duration-300 dark:text-[#66816d]">
              {hiddenProjectsCount} more
            </span>
          )}
        </button>
      )}
    </PageSection>
  );
}
