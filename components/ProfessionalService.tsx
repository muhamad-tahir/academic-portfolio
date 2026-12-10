
"use client";

import { PageSection } from "@/components/PageSection";
import { motion } from "framer-motion";

type Service = {
  date: string;
  title: string;
  certificate?: string;
};

const services: Service[] = [
  {
    date: "Dec 2026",
    title:
      "Peer Reviewer — IEEE International Electric Machines & Drives Conference (IEMDC)",
  },
];

function ServiceItem({
  service,
  index,
}: {
  service: Service;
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
        [{service.date}]
      </p>

      {/* Professional service title */}
      <p className="text-[14px] leading-relaxed text-[#1a3520] transition-colors duration-300 dark:text-[#e4eee6] md:text-[15px]">
        {service.title}

        {service.certificate && (
          <>
            {" "}
            <a
              href={service.certificate}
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

export function ProfessionalService() {
  return (
    <PageSection
      id="professional-service"
      className="!py-12 bg-white transition-colors duration-300 dark:bg-[#07120a]"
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
          Service
        </p>

        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Professional Service
          </h2>
        </div>
      </motion.div>

      {/* Professional service list */}
      <div className="border-y border-[#c0d4c2]/50 transition-colors duration-300 dark:border-[#29412f]">
        {services.map((service, index) => (
          <ServiceItem
            key={`${service.date}-${index}`}
            service={service}
            index={index}
          />
        ))}
      </div>
    </PageSection>
  );
}
