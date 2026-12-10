"use client";

import { PageSection } from "@/components/PageSection";

export function VisitorMap() {
  return (
    <PageSection
      id="visitors"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      <div className="mb-8">
        <div className="flex items-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Visitors
          </h2>
        </div>
      </div>

      <div className="max-w-sm overflow-hidden rounded-md border border-[#c0d4c2]/50 p-3 transition-colors duration-300 dark:border-[#29412f]">
        {/* Paste your visitor-map embed code here */}
      </div>
    </PageSection>
  );
}