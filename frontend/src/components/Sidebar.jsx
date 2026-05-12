import { useLocation, useNavigate, NavLink } from 'react-router-dom';

const navItems = [
  { icon: 'grid_view', label: 'Fleet', path: '/overview' },
  { icon: 'monitoring', label: 'Anomalies', path: '/anomalies' },
  { icon: 'hub', label: 'Topology', path: '/topology' },
  { icon: 'psychology', label: 'Ask AI', path: '/askai' },
  { icon: 'database', label: 'Logs', path: '/logs' },
  { icon: 'emergency_home', label: 'Alerts', path: '/alerts' },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="bg-void-abyss border-r border-outline-variant w-[240px] h-screen fixed left-0 top-0 flex flex-col py-md z-[60]">
      {/* Header */}
      <div className="px-md mb-xl flex items-center gap-sm">
        <div className="w-10 h-10 rounded bg-void-raised flex items-center justify-center border border-outline-variant text-secondary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dns</span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline-xl text-headline-xl text-primary leading-tight">US-EAST-1</span>
          <span className="font-label-xs text-label-xs text-text-secondary uppercase tracking-widest">Production Cluster</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 flex flex-col gap-xs px-sm">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `font-label-sm text-label-sm flex items-center gap-sm px-sm py-sm rounded-r transition-all duration-200 ease-in-out border-l-4 w-full text-left ${
              isActive
                ? 'bg-void-raised text-secondary border-secondary font-bold'
                : 'text-on-surface-variant hover:bg-void-surface hover:text-on-surface border-transparent'
            }`}
          >
            {({ isActive }) => (
              <>
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                {item.label}
                {item.label === 'Alerts' && !isActive && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-signal-critical shadow-[0_0_8px_rgba(255,59,59,0.8)]"></span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* CTA */}
      <div className="px-md mt-auto mb-lg">
        <button
          onClick={() => navigate('/deployments')}
          className="w-full bg-void-highlight text-secondary border border-secondary font-label-sm text-label-sm py-sm px-md rounded hover:bg-secondary hover:text-void-base transition-colors flex justify-center items-center gap-xs"
        >
          <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
          Deploy Manifest
        </button>
      </div>

      {/* Footer Navigation */}
      <nav className="flex flex-col gap-xs px-sm border-t border-outline-variant pt-md">
        <a
          href="#"
          className="text-on-surface-variant hover:bg-void-surface hover:text-on-surface font-label-sm text-label-sm flex items-center gap-sm px-sm py-sm rounded transition-all duration-200 ease-in-out"
        >
          <span className="material-symbols-outlined text-[18px]">menu_book</span>
          Documentation
        </a>
        <NavLink
          to="/settings"
          className={({ isActive }) => `font-label-sm text-label-sm flex items-center gap-sm px-sm py-sm rounded transition-all duration-200 ease-in-out w-full text-left ${
            isActive
              ? 'bg-void-raised text-secondary font-bold'
              : 'text-on-surface-variant hover:bg-void-surface hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">query_stats</span>
          System Status
        </NavLink>
      </nav>
    </aside>
  );
}
