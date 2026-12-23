import { useEffect, useState } from "react";
import { Loader2, Check } from "lucide-react";

const NotesEditor = ({ value, onSave }) => {
  const [text, setText] = useState(value || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setText(value || "");
    setSaved(false);
  }, [value]);

  const dirty = text !== (value || "");

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await onSave(text);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <textarea
        rows={3}
        maxLength={2000}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved(false);
        }}
        placeholder="Add your private notes (not visible to the candidate)..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none text-sm resize-none transition-all"
      />
      <div className="flex items-center justify-end gap-3 mt-2">
        {saved && !dirty && (
          <span className="flex items-center gap-1 text-xs text-emerald-600">
            <Check size={14} /> Saved
          </span>
        )}
        <button
          onClick={handleSave}
          disabled={!dirty || saving}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-800 text-white text-sm font-medium hover:bg-green-900 transition-colors disabled:opacity-40"
        >
          {saving && <Loader2 size={14} className="animate-spin" />}
          Save notes
        </button>
      </div>
    </div>
  );
};

export default NotesEditor;