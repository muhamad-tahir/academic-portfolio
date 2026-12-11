"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-[#c0d4c2]/50 bg-white transition-colors duration-300 dark:border-[#29412f] dark:bg-[#07120a]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-8">

        {/* Copyright */}
        <p className="font-mono text-[11px] text-[#66816d] transition-colors duration-300 dark:text-[#9ab49f]">
          © {currentYear} Muhammad Tahir
        </p>

        {/* Back to top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="font-mono text-[11px] text-[#66816d] transition-colors duration-300 hover:text-[#1a3520] dark:text-[#9ab49f] dark:hover:text-white"
        >
          Back to top ↑
        </button>

      </div>
    </footer>
  );
}