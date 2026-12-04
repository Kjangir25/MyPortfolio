const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#flagships' },
  { label: 'Projects', href: '#matrix' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  return (
    <header data-swarm-section="" className="sticky top-0 z-40 w-full bg-[#060608]/95 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          data-swarm-box=""
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5192B]"
        >
          <span className="w-7 h-7 rounded bg-[#E5192B] text-white font-mono text-xs font-bold flex items-center justify-center">
            K
          </span>
          <span className="font-[var(--font-display)] text-sm sm:text-base font-bold tracking-tight text-white">
            Kumkum Jangir
          </span>
        </a>

        <nav data-swarm-box="" aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5192B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div data-swarm-box="" className="flex items-center shrink-0">
          <a
            href="#contact"
            className="px-4 py-2 rounded-md bg-[#E5192B] hover:bg-[#C81424] text-white text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
