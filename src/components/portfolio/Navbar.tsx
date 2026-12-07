import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 15);

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? "bg-[#F5F4EF]/95 backdrop-blur-md border-[#D4D1CA] shadow-sm py-3"
          : "bg-[#F5F4EF] border-[#D4D1CA] py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand identity */}
        <a
          href="#hero"
          className="group flex items-baseline gap-2 font-display font-bold text-base tracking-tight text-[#171717]"
        >
          <span className="w-2 h-2 bg-[#171717] group-hover:bg-[#3157D5] transition-colors" />
          <span className="uppercase">Manikandan Senthil</span>
          <span className="font-mono text-[11px] font-normal text-[#777777] hidden sm:inline">
            / PORTFOLIO 2026
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`font-mono text-xs tracking-wider transition-colors ${
                  isActive
                    ? "text-[#3157D5] font-bold"
                    : "text-[#777777] hover:text-[#171717]"
                }`}
              >
                {item.label.toUpperCase()}
              </a>
            );
          })}
        </nav>

        {/* Desktop Direct Actions */}
        <div className="hidden sm:flex items-center gap-2">
          <a
            href="https://drive.google.com/file/d/1OIHw3_2D-dpA06Yczcyurc7hROrxm5Dc/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-medium text-[#171717] bg-white border border-[#D4D1CA] hover:border-[#171717] transition-colors"
          >
            <FileText size={12} />
            <span>RESUME</span>
            <ArrowUpRight size={12} className="text-[#777777]" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-3.5 py-1.5 font-mono text-xs font-semibold text-white bg-[#171717] hover:bg-[#3157D5] transition-colors"
          >
            CONTACT
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-[#171717] border border-[#D4D1CA] bg-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#F5F4EF] border-t border-[#D4D1CA] px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-sm tracking-wider text-[#171717] hover:text-[#3157D5] py-1 border-b border-[#D4D1CA]/60 flex items-center justify-between"
                onClick={() => setOpen(false)}
              >
                <span>{item.label.toUpperCase()}</span>
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href="https://drive.google.com/file/d/1OIHw3_2D-dpA06Yczcyurc7hROrxm5Dc/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2 font-mono text-xs font-medium bg-white border border-[#D4D1CA] text-[#171717]"
              onClick={() => setOpen(false)}
            >
              DOWNLOAD RESUME
            </a>
            <a
              href="#contact"
              className="w-full text-center py-2 font-mono text-xs font-semibold bg-[#171717] text-white"
              onClick={() => setOpen(false)}
            >
              CONTACT
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
