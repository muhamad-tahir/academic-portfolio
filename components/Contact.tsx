"use client";

import { PageSection } from "@/components/PageSection";
import { Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <PageSection
      id="contact"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      {/* Section Heading */}
      <div className="mb-12">
        <p className="mb-4 ml-18 font-mono text-[10px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
          Contact
        </p>

        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono font-bold text-[14px] uppercase tracking-[0.2em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Get In Touch
          </h2>
        </div>
      </div>

      <div className="max-w-2xl">
        <p className="mb-10 text-lg italic leading-relaxed text-[#5d7a65] transition-colors duration-300 dark:text-[#cfdccf]">
         I am always open to discussing academic and research opportunities, as well as innovative ideas.
        </p>

        <div className="space-y-6">
          <a
            href="mailto:muhammad.tahir@eecs.korea.ac.kr"
            className="group flex items-center gap-5"
          >
            <Mail
              className="h-6 w-6 shrink-0 text-[#5d7a65] transition-colors group-hover:text-[#2d5035] dark:text-[#9ab49f]"
              strokeWidth={2.2}
            />

            <span className="font-mono text-base text-[#5d7a65] transition-colors group-hover:text-[#2d5035] dark:text-[#dce7de]">
              muhammad.tahir@eecs.korea.ac.kr
            </span>
          </a>

          <div className="flex items-center gap-5">
            <MapPin
              className="h-6 w-6 shrink-0 text-[#5d7a65] dark:text-[#9ab49f]"
              strokeWidth={2.2}
            />

            <span className="font-mono text-base text-[#5d7a65] dark:text-[#dce7de]">
              Seoul, South Korea
            </span>
          </div>
        </div>
      </div>
    </PageSection>
  );
}