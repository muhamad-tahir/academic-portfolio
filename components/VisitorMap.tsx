"use client";

import { PageSection } from "@/components/PageSection";
import { useEffect, useRef, useState } from "react";

const MAP_WIDTH = 453;
const MAP_HEIGHT = 233;

const mapHTML = `
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base target="_blank" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <script
      type="text/javascript"
      id="mapmyvisitors"
      src="https://mapmyvisitors.com/map.js?cl=e5eee6&w=453&t=n&d=cyH5MDpmVTYXWqAKoVFs6DdMC5DAjh2Ei5TCCfnrNhc&co=526b58&cmo=e05252&cmn=f4c542">
    </script>
  </body>
</html>
`;

export function VisitorMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const resizeMap = () => {
      setScale(
        Math.min(container.clientWidth / MAP_WIDTH, 1)
      );
    };

    resizeMap();

    const observer = new ResizeObserver(resizeMap);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <PageSection
      id="visitors"
      className="bg-white transition-colors duration-300 dark:bg-[#07120a]"
    >
      {/* Centered heading */}
      <div className="mb-8">
        <div className="flex items-center justify-center gap-4">
          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />

          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#90aa98] transition-colors duration-300 dark:text-[#7f9e87]">
            Visitors
          </h2>

          <span className="block h-px w-6 bg-[#c0d4c2] transition-colors duration-300 dark:bg-[#29412f]" />
        </div>
      </div>

      {/* Centered visitor map */}
      <div className="mx-auto w-full max-w-[479px] overflow-hidden rounded-md border border-[#c0d4c2]/50 p-3 transition-colors duration-300 dark:border-[#29412f]">
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden rounded-sm"
          style={{
            height: MAP_HEIGHT * scale,
          }}
        >
          <iframe
            title="Global Visitor Map"
            srcDoc={mapHTML}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            scrolling="no"
            className="block border-0"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          />
        </div>
      </div>
    </PageSection>
  );
}