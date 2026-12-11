
"use client";

import { PageSection } from "@/components/PageSection";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { SiGithub } from "react-icons/si";

type PersonLink = {
  label: string;
  name: string;
  url: string;
};

type ProjectLink = {
  label: string;
  url: string;
  kind: "github" | "pdf";
};

type ResearchGroup = {
  name?: string;
  role?: string;
  collaborator?: PersonLink;
  bullets: string[];
  links?: ProjectLink[];
};

type ExperienceItem = {
  org: string;
  role: string;
  location: string;
  dateRange: string;
  advisor?: PersonLink;
  projects: ResearchGroup[];
};

const experiences: ExperienceItem[] = [
  {
    org: "Electrical Energy Conversion System Lab (EECSL)",
    role: "Research Assistant",
    location: "Korea University, Seoul, South Korea",
    dateRange: "Sep 2025 – Present",
    advisor: {
      label: "Advisor",
      name: "Prof. Sang Bin Lee",
      url: "https://home.eecs.korea.ac.kr/professor",
    },
    projects: [
      {
        bullets: [
          "Designed and experimentally evaluated search coils for noninvasive stray-flux monitoring of rotating electrical machines, using measurements from 7.5 hp and 50 hp induction motors and a 4.9 MVA synchronous generator.",
          "Derived analytical expressions for flux linkage in frame-mounted rectangular and circular search coils. Used the resulting sinc and first-order Bessel functions to investigate how coil geometry and the number of machine pole pairs influence stray-flux signal strength.",
          "Investigated the influence of axial search-coil placement on rotor fault detection sensitivity through experimental measurements at different positions along the motor frame.",
          "Compared air-core and I-, U-, and T-shaped iron-core search coils under healthy and faulty operating conditions to evaluate induced signal strength and fault detection sensitivity. Used a separate air-gap search coil to assess whether the external magnetic cores distorted the air-gap flux waveform.",
        ],
      },
      {
        name: "Yoke-Flux Sensing & Energy Harvesting",
        role: "Research Collaborator",
        collaborator: {
          label: "Collaborator",
          name: "Sungwoo Choe",
          url: "https://ieeexplore.ieee.org/author/365633816809564", // Add actual profile URL later
        },
        bullets: [
          "Evaluated a single-turn search coil wound around the stator yoke of an induction motor for detecting rotor faults and harvesting energy to charge a battery for wireless condition monitoring.",

          "Compared yoke-flux spectra with air-gap flux, stray flux, stator current, and vibration measurements on a 5.5 kW induction motor to assess sensitivity to broken rotor bar faults and dynamic eccentricity.",

          "Analyzed the yoke-flux response of a 27.5 kW induction motor to assess sensitivity to turn-to-turn short-circuit faults and dynamic eccentricity relative to shaft misalignment, mechanical looseness, and load imbalance.",

          "Experimentally evaluated yoke-flux energy harvesting for charging a 3.7 V lithium-ion battery using a rectifier and DC–DC converter.",
        ],
      },
    ],
  },

  {
    org: "Haptics, Human Robotics & Condition Monitoring Lab",
    role: "Undergraduate Researcher",
    location: "NED University, Karachi, Pakistan",
    dateRange: "Oct 2023 – Aug 2024",
    advisor: {
      label: "Co-Advisor",
      name: "Dr. Riaz Uddin",
      url: "https://ncra.neduet.edu.pk/team.html",
    },
    projects: [
      {
        name: "Robotic Arm for Automated Refueling",
        bullets: [
          "Developed 3-DOF and 5-DOF robotic arm models in SOLIDWORKS and prepared technical drawings for fabrication. Calculated joint torque requirements and gear reduction ratios to determine suitable motor specifications.",

          "Modeled DC motor dynamics, analyzed forward and inverse kinematics, and simulated the 3-DOF robotic arm in MATLAB to investigate its motion and joint position control.",

          "Built a 5-DOF robotic arm prototype using custom 3D-printed components and integrated DC motors, encoders, and motor drivers with an Arduino-based controller for PID joint position control.",
        ],
        links: [
          {
            label: "View on GitHub",
            url: "https://github.com/muhamad-tahir/automated-refueling-robotic-arm", // Replace with actual GitHub URL
            kind: "github",
          },
          {
            label: "View Project Report",
            url: "/reports/Robotic-Refueling-Arm.pdf", // Replace with actual PDF URL
            kind: "pdf",
          },
        ],
      },
    ],
  },

  {
    org: "AMCORP Engineering & Construction (Pvt) Limited",
    role: "Electrical Intern",
    location: "Karachi, Pakistan",
    dateRange: "Mar 2024 – Apr 2024",
    projects: [
      {
        bullets: [
          "Assessed electrical load requirements to determine appropriate solar panel, inverter, and battery capacities. Compared grid-tied, off-grid, and hybrid photovoltaic system designs based on estimated energy production, installation costs, and payback periods.",

          "Assisted with the installation of solar panels, inverters, and charge controllers, including panel alignment, electrical wiring, and grounding. Documented installation progress, system efficiency, and energy production.",
        ],
      },
    ],
  },

  {
    org: "AJK Power Development Organization (AJK PDO)",
    role: "Electrical Intern",
    location:
      "Sharian Power Station (3.2 MW), Muzaffarabad, AJK, Pakistan",
    dateRange: "Mar 2023 – Apr 2023",
    projects: [
      {
        bullets: [
          "Studied the operation of two 1.6 MW single-jet Pelton turbines and their 6.6 kV generators, including generator excitation, plant control and protection, lubrication, and cooling systems.",

          "Observed switchgear maintenance procedures, including circuit breaker and busbar inspections and protective relay testing. Analyzed grid SCADA data and technical documentation to assess hydropower plant operating conditions.",
        ],
      },
    ],
  },
];

function PersonHyperlink({ person }: { person: PersonLink }) {
  return (
    <span>
      {person.label}:{" "}
      <a
        href={person.url}
        target={person.url === "#" ? undefined : "_blank"}
        rel="noopener noreferrer"
        aria-disabled={person.url === "#"}
        onClick={(event) => {
          if (person.url === "#") {
            event.preventDefault();
          }
        }}
        className="italic text-[#66816d] underline decoration-[#90aa98] underline-offset-4 transition-colors duration-300 hover:text-[#1a3520] hover:decoration-[#1a3520] dark:text-[#9ab49f] dark:hover:text-white dark:hover:decoration-white"
      >
        {person.name}
      </a>
    </span>
  );
}

export function Experience() {
  return (
    <PageSection id="experience" title="Experience">
      <div>
        {experiences.map((experience, index) => (
          <motion.div
            key={experience.org}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.08,
              duration: 0.5,
            }}
            className="grid gap-6 border-t border-[#c0d4c2]/50 py-8 transition-colors duration-300 dark:border-[#29412f] md:grid-cols-[200px_1fr] md:gap-12"
          >
            {/* Organization and experience information */}
            <div className="shrink-0">

              {/* Organization name */}
              <p className="mb-2 text-sm font-semibold leading-snug text-[#1a3520] dark:text-[#e4eee6]">
                {experience.org}
              </p>

              {/* Designation */}
              <p className="mb-2 text-xs font-medium leading-relaxed text-[#3a5440] dark:text-[#b5cdb9]">
                {experience.role}
              </p>

              {/* University and location */}
              <p className="mb-2 text-xs leading-relaxed text-[#7f9e87] dark:text-[#9ab49f]">
                {experience.location}
              </p>

              {/* Duration */}
              <p className="font-mono text-[10px] leading-relaxed text-[#90aa98] dark:text-[#8fa995]">
                {experience.dateRange}
              </p>

              {/* Advisor hyperlink */}
              {experience.advisor && (
                <p className="mt-2 text-xs leading-relaxed text-[#7f9e87] dark:text-[#9ab49f]">
                  <PersonHyperlink person={experience.advisor} />
                </p>
              )}
            </div>

            {/* Research contributions and responsibilities */}
            <div className="space-y-6">
              {experience.projects.map((project, projectIndex) => (
                <div key={project.name || projectIndex}>

                  {/* Optional research project title */}
                  {project.name && (
                    <h3 className="mb-2 text-sm font-semibold leading-snug text-[#3a5440] dark:text-[#d4e4d7]">
                      {project.name}
                    </h3>
                  )}

                  {/* Collaborative research designation */}
                  {project.role && (
                    <p className="mb-1 text-xs italic text-[#7f9e87] dark:text-[#9ab49f]">
                      {project.role}
                    </p>
                  )}

                  {/* Collaborator hyperlink */}
                  {project.collaborator && (
                    <p className="mb-3 text-xs leading-relaxed text-[#7f9e87] dark:text-[#9ab49f]">
                      <PersonHyperlink
                        person={project.collaborator}
                      />
                    </p>
                  )}

                  {/* Experience bullet points */}
                  <ul className="space-y-3">
                    {project.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-[#5d7a65] dark:text-[#a5bba9]"
                      >
                        <span className="mt-0.5 shrink-0 text-[#c0d4c2] dark:text-[#66816d]">
                          —
                        </span>

                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* GitHub and project report links */}
                  {project.links && project.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target={
                            link.url === "#" ? undefined : "_blank"
                          }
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
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </PageSection>
  );
}
