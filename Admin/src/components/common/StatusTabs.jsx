const StatusTabs = ({ tabs, active, onChange }) => (
  <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
    {tabs.map((t) => {
      const isActive = t.key === active;
      return (
        <button
          key={t.key || "all"}
          onClick={() => onChange(t.key)}
          className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            isActive
              ? "bg-green-950 text-white border-green-950"
              : "bg-white text-gray-600 border-gray-200 hover:border-amber-400"
          }`}
        >
          {t.label}
          <span
            className={`text-[11px] px-2 py-0.5 rounded-full ${
              isActive ? "bg-amber-400 text-green-950" : "bg-gray-100 text-gray-500"
            }`}
          >
            {t.count ?? 0}
          </span>
        </button>
      );
    })}
  </div>
);

export default StatusTabs;