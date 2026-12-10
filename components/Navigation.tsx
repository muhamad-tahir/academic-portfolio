"use client";

import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { name: "About", to: "about" },
  { name: "Research", to: "research-interests" },
  { name: "Experience", to: "experience" },
  { name: "Publications", to: "publications" },
  { name: "Projects", to: "projects" },
  { name: "News", to: "news" },
  { name: "Contact", to: "contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-[var(--nav-background)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
        <ScrollLink
          to="about"
          smooth
          duration={500}
          offset={-56}
          className="shrink-0 cursor-pointer font-mono text-xs tracking-wider text-foreground transition-colors hover:opacity-70"
        >
          Tahir
        </ScrollLink>

        <div className="hidden items-center md:flex">
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <ScrollLink
                key={item.name}
                to={item.to}
                smooth
                duration={500}
                offset={-56}
                className="cursor-pointer font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.name}
              </ScrollLink>
            ))}
          </div>

          <div className="ml-10">
            <ThemeToggle />
          </div>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="text-muted-foreground transition-colors hover:text-foreground md:hidden"
          onClick={() => setIsOpen((previous) => !previous)}
        >
          {isOpen ? (
            <X className="h-5 w-5" strokeWidth={2.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="border-t border-border bg-background px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <ScrollLink
                key={item.name}
                to={item.to}
                smooth
                duration={500}
                offset={-56}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
              >
                {item.name}
              </ScrollLink>
            ))}

            <div className="mt-2 border-t border-border pt-5">
              <ThemeToggle />
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}