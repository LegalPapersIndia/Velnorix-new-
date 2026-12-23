import { NavLink } from "react-router-dom";
import { navItems } from "./navItems";
import BrandMark from "./BrandMark";
import { useStats } from "../../context/StatsContext";

export const NavBadge = ({ count }) =>
  count > 0 ? (
    <span className="ml-auto min-w-5 h-5 px-1.5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center">
      {count > 99 ? "99+" : count}
    </span>
  ) : null;

const Sidebar = () => {
  const { stats } = useStats();

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-green-950 text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
        <BrandMark size={38} />
        <div>
          <p className="font-display text-base font-semibold leading-tight tracking-wide">
            VELNORIX
          </p>
          <p className="font-mono text-[10px] tracking-widest uppercase text-white/40">
            Admin Panel
          </p>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-amber-400 text-green-950"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <item.icon size={18} />
            {item.name}
            {item.badge && <NavBadge count={stats?.[item.badge]?.new} />}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-4 border-t border-white/10">
        <p className="font-mono text-[10px] text-white/30">
          © {new Date().getFullYear()} Velnorix Admin
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;