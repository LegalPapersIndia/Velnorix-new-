import { useState } from "react";
import { X } from "lucide-react";

const ListEditor = ({ label, hint, items, onChange, placeholder, max = 20 }) => {
  const [draft, setDraft] = useState("");
  const full = items.length >= max;

  const add = () => {
    const value = draft.trim();
    if (!value || full) return;
    onChange([...items, value.slice(0, 150)]);
    setDraft("");
  };

  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-wider text-green-800 mb-2">
        {label}{" "}
        <span className="normal-case tracking-normal text-gray-400">
          ({items.length}/{max})
        </span>
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          onBlur={add}
          disabled={full}
          placeholder={full ? "Limit reached" : placeholder}
          className="flex-1 min-w-0 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none text-sm transition-all disabled:bg-gray-50"
        />
        <button
          type="button"
          onClick={add}
          disabled={full || !draft.trim()}
          className="px-4 rounded-xl bg-green-800 text-white text-sm font-medium hover:bg-green-900 transition-colors disabled:opacity-40"
        >
          Add
        </button>
      </div>

      {hint && <p className="text-xs text-gray-400 mt-1.5">{hint}</p>}

      {items.length > 0 && (
        <ul className="flex flex-wrap gap-2 mt-3">
          {items.map((item, i) => (
            <li
              key={`${item}-${i}`}
              className="inline-flex items-center gap-1.5 bg-green-50 text-green-900 text-sm pl-3 pr-2 py-1.5 rounded-full"
            >
              {item}
              <button
                type="button"
                onClick={() => onChange(items.filter((_, idx) => idx !== i))}
                aria-label={`Remove ${item}`}
                className="w-5 h-5 rounded-full flex items-center justify-center text-green-700 hover:bg-green-800 hover:text-white transition-colors"
              >
                <X size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListEditor;