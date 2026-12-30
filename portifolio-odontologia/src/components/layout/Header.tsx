import { useEffect, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { NAV_LINKS, PROFESSIONAL_NAME } from "../../config/site";
import WhatsAppButton from "../ui/WhatsAppButton";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="font-display text-lg text-forest">
          {PROFESSIONAL_NAME}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink hover:text-forest transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton label="Agendar conversa" />
        </div>

        <button
          type="button"
          className="md:hidden text-forest"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaXmark size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-cream px-6 pb-6 shadow-sm">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-ink hover:text-forest"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <WhatsAppButton label="Agendar conversa" className="w-full" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
