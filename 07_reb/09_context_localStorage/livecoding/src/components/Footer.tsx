import { useTheme } from "../context/ThemeContext";
const Footer = () => {
  // Angenommen, dein Context liefert "theme"
  // const { theme } = useContext(ThemeContext);
  const { theme } = useTheme();

  return (
    <footer
      className={`w-full py-12 border-t transition-colors duration-300 ${
        // Dynamische Klassen für Dark/Light Mode
        theme === "dark"
          ? "bg-slate-800 border-slate-600 shadow-blue-900/20 text-white"
          : "bg-white border-amber-100 shadow-amber-900/10 text-slate-900"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Raster für die Inhalte */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Sektion 1: Brand / Slogan */}
          <div className="flex flex-col space-y-4">
            <h2 className="text-xl font-black tracking-tighter uppercase italic">
              Prima-Reise
            </h2>
            <p className="text-sm opacity-70 leading-relaxed max-w-xs mx-auto md:mx-0">
              Entdecke die Welt mit uns. Wir planen deine Träume, damit du die
              Momente genießen kannst.
            </p>
          </div>

          {/* Sektion 2: Quick Links (About) */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold opacity-50">
              Über uns
            </h3>
            <nav className="flex flex-col space-y-2">
              <a
                href="#about"
                className="text-sm hover:text-amber-500 transition-colors"
              >
                Unsere Geschichte
              </a>
              <a
                href="#team"
                className="text-sm hover:text-amber-500 transition-colors"
              >
                Das Team
              </a>
              <a
                href="#jobs"
                className="text-sm hover:text-amber-500 transition-colors"
              >
                Karriere
              </a>
            </nav>
          </div>

          {/* Sektion 3: Kontakt */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold opacity-50">
              Kontakt
            </h3>
            <div className="text-sm space-y-2">
              <p className="hover:text-amber-500 transition-colors">
                <span className="font-semibold">E-Mail:</span>
                <a href="mailto:prima-reise@reilkand.de" className="ml-1">
                  prima-reise@reilkand.de
                </a>
              </p>
              <p>Reiseland Straße 12</p>
              <p>12345 Traumstadt</p>
            </div>
          </div>
        </div>

        {/* Untere Zeile: Copyright & Socials */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-40">
            © 2026 Prima-Reise. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 opacity-60">
            {/* Platzhalter für Social Media Icons */}
            <span className="text-xs cursor-pointer hover:text-amber-500">
              Instagram
            </span>
            <span className="text-xs cursor-pointer hover:text-amber-500">
              Facebook
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
