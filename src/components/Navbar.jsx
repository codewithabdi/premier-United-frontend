import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, House, Shield, BarChart3, Trophy } from "lucide-react";

function NavItem({ to, label, icon, onClick }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-semibold transition ${
        isActive
          ? "border border-cyan-400/20 bg-cyan-400/10 text-white"
          : "border border-transparent text-white/70 hover:border-white/10 hover:bg-white/5 hover:text-white"
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}

function DesktopNavLink({ to, label, isPrimary = false }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  if (isPrimary) {
    return (
      <Link
        to={to}
        className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:scale-[1.02]"
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        isActive
          ? "bg-white/10 text-white"
          : "text-white/75 hover:bg-white/10 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#08111f]/95 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="mx-auto flex min-h-[88px] max-w-[1600px] items-center justify-between px-6 md:px-10">
          <Link to="/" className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-lg">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg"
                alt="Premier League logo"
                className="h-9 w-9 object-contain"
              />
            </div>

            <div>
              <p className="text-2xl font-bold tracking-tight text-white">
                Premier United
              </p>
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">
                Fantasy Center
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <DesktopNavLink to="/" label="Home" />
            <DesktopNavLink to="/squad" label="Squad Selection" isPrimary />
            <DesktopNavLink to="/stats" label="Stats" />
            <DesktopNavLink to="/teams" label="Teams" />
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[70] transition ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/55 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute left-0 top-0 h-full w-[320px] border-r border-white/10 bg-[#07111f] p-6 shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Menu</h2>
              <p className="mt-1 text-sm text-white/50">Premier United</p>
            </div>

            <button
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <NavItem
              to="/"
              label="Home"
              icon={<House size={20} />}
              onClick={() => setMenuOpen(false)}
            />
            <NavItem
              to="/squad"
              label="Squad Selection"
              icon={<Trophy size={20} />}
              onClick={() => setMenuOpen(false)}
            />
            <NavItem
              to="/stats"
              label="Stats"
              icon={<BarChart3 size={20} />}
              onClick={() => setMenuOpen(false)}
            />
            <NavItem
              to="/teams"
              label="Teams"
              icon={<Shield size={20} />}
              onClick={() => setMenuOpen(false)}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;