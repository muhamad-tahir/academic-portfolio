
"use client";

import { PageSection } from "@/components/PageSection";
import { motion } from "framer-motion";

const interests = [
  {
    title: "Condition Monitoring & Fault Diagnosis\nof Electric Machines",
    desc: "Sensing & Signal Analysis · Bearing & Mechanical Faults · Rotor & Permanent-Magnet Faults · Diagnostics Under Variable Operating Conditions · Model-Based & Data-Driven Diagnosis · Prognostics & Predictive Maintenance · Stator Winding & Insulation Health",
    venues: [
      "Fault Mechanisms · Condition Assessment",
      "Diagnostic Methods",
    ],
  },
  {
    title: "Electric Machine Modeling & Design",
    desc: "Electromagnetic Modeling · Finite Element Analysis · Induction & Permanent-Magnet Machines · Loss Analysis & Efficiency Optimization",
    venues: [
      "Electromagnetic Design · Simulation",
      "Performance Optimization",
    ],
  },
  {
    title: "Power Electronics & Electric Drives",
    desc: "Sensorless Vector Control of AC Drives · Inverter Modulation Strategies (SVPWM, DPWM, and Overmodulation) · Power Converter Design & Control · Fault-Tolerant Motor Drives",
    venues: [
      "Power Conversion · Motor Drives",
      "Control Strategies",
    ],
  },
];

export function ResearchInterests() {
  const visibleInterests = interests.filter(
    (interest) => interest.title.trim()
  );

  return (
    <PageSection id="research-interests" title="Research Interests">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl text-sm italic leading-relaxed text-[#5d7a65] transition-colors duration-300 dark:text-[#a5bba9]"
      >
        My research focuses on the condition monitoring and fault diagnosis of
        electrical machines. My interests also extend to how motors are designed
        and how the power converters that drive them can sustain reliable
        operation.
      </motion.p>

      <div>
        {visibleInterests.map((interest, i) => (
          <motion.div
            key={interest.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.07,
              duration: 0.5,
            }}
            className="grid gap-6 border-t border-[#c0d4c2]/50 py-7 transition-colors duration-300 dark:border-[#29412f] md:grid-cols-[1fr_2fr] md:gap-12"
          >
            <div>
              {/* Research title */}
              <h3 className="mb-2 whitespace-pre-line text-sm font-semibold leading-snug text-[#1a3520] transition-colors duration-300 dark:text-[#e4eee6]">
                {interest.title}
              </h3>

              {/* Research keywords */}
              <p className="w-fit max-w-full text-center font-mono text-[10px] leading-relaxed tracking-wider text-[#90aa98] transition-colors duration-300 dark:text-[#8fa995]">
                {interest.venues.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>

            {/* Research description */}
            <p className="text-sm leading-relaxed text-[#5d7a65] transition-colors duration-300 dark:text-[#a5bba9]">
              {interest.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </PageSection>
  );
}
