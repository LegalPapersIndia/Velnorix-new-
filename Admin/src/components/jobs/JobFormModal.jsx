import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, Upload, Trash2, Plus, Loader2 } from "lucide-react";
import { createJob, updateJob } from "../../api/jobApi";
import ToggleSwitch from "../common/ToggleSwitch";
import ListEditor from "../common/ListEditor";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const COUNTRIES = [
  "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain",
  "Jordan", "Albania", "Malaysia", "Singapore", "India",
];
const CURRENCIES = ["AED", "SAR", "QAR", "KWD", "OMR", "BHD", "JD", "EURO", "USD", "INR"];

const inputClass =
  "w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none text-sm transition-all";
const labelClass =
  "block text-xs font-mono uppercase tracking-wider text-green-800 mb-2";
const smallLabel =
  "block text-[11px] font-mono uppercase tracking-wider text-gray-500 mb-1";

let keyCounter = 0;
const nextKey = () => `pos-${++keyCounter}`;
const emptyPosition = () => ({
  _key: nextKey(),
  title: "",
  vacancies: "",
  salaryMin: "",
  salaryMax: "",
  note: "",
});

const SectionTitle = ({ children }) => (
  <h4 className="font-display text-base text-green-950 pb-2 border-b border-gray-100">
    {children}
  </h4>
);

const JobFormModal = ({ job, countries = [], onClose, onSuccess }) => {
  const isEdit = !!job;

  const [form, setForm] = useState({
    title: job?.title || "",
    country: job?.country || "",
    employer: job?.employer || "",
    currency: job?.currency || "AED",
    description: job?.description || "",
    applyNote: job?.applyNote || "",
    contactPhone: job?.contactPhone || "",
    contactEmail: job?.contactEmail || "",
    status: job?.status || "open",
    lastDate: job?.lastDate ? job.lastDate.slice(0, 10) : "",
  });
  const [isUrgent, setIsUrgent] = useState(job?.isUrgent ?? false);
  const [positions, setPositions] = useState(() =>
    job?.positions?.length
      ? job.positions.map((p) => ({
          _key: nextKey(),
          title: p.title || "",
          vacancies: p.vacancies ?? "",
          salaryMin: p.salaryMin ?? "",
          salaryMax: p.salaryMax ?? "",
          note: p.note || "",
        }))
      : [emptyPosition()]
  );
  const [highlights, setHighlights] = useState(job?.highlights || []);
  const [benefits, setBenefits] = useState(job?.benefits || []);
  const [documents, setDocuments] = useState(job?.requiredDocuments || []);

  const [posterFile, setPosterFile] = useState(null); // { file, preview }
  const [posterRemoved, setPosterRemoved] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Object URL cleanup
  const posterRef = useRef(null);
  posterRef.current = posterFile;
  useEffect(
    () => () => posterRef.current && URL.revokeObjectURL(posterRef.current.preview),
    []
  );

  // Body scroll lock + Escape
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && !loading && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [loading, onClose]);

  const countryOptions = Array.from(new Set([...COUNTRIES, ...countries]));
  const posterSrc =
    posterFile?.preview || (!posterRemoved && job?.poster?.url) || null;

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ----- positions -----
  const updatePosition = (key, field, value) =>
    setPositions((prev) =>
      prev.map((p) => (p._key === key ? { ...p, [field]: value } : p))
    );
  const addPosition = () => setPositions((prev) => [...prev, emptyPosition()]);
  const removePosition = (key) =>
    setPositions((prev) => (prev.length > 1 ? prev.filter((p) => p._key !== key) : prev));

  // ----- poster -----
  const handlePoster = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");

    if (!ALLOWED.includes(file.type)) {
      return setError("Only JPG, PNG or WebP images are allowed");
    }
    if (file.size > MAX_SIZE) {
      return setError("Poster is larger than 5MB");
    }
    if (posterFile) URL.revokeObjectURL(posterFile.preview);
    setPosterFile({ file, preview: URL.createObjectURL(file) });
  };

  const removePoster = () => {
    if (posterFile) {
      URL.revokeObjectURL(posterFile.preview);
      setPosterFile(null);
    } else {
      setPosterRemoved(true);
    }
  };

  // ----- submit -----
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) return setError("Please enter the job title");
    if (!form.country.trim()) return setError("Please enter the country");
    if (form.contactEmail && !/^\S+@\S+\.\S+$/.test(form.contactEmail)) {
      return setError("Please enter a valid contact email");
    }

    const cleanPositions = [];
    for (const p of positions) {
      const title = p.title.trim();
      const hasData = title || p.vacancies !== "" || p.salaryMin !== "" || p.salaryMax !== "";
      if (!hasData) continue;
      if (!title) return setError("Every position needs a name");

      const nums = [p.vacancies, p.salaryMin, p.salaryMax];
      if (nums.some((n) => n !== "" && (Number.isNaN(Number(n)) || Number(n) < 0))) {
        return setError(`Please check the numbers in "${title}"`);
      }
      if (
        p.salaryMin !== "" &&
        p.salaryMax !== "" &&
        Number(p.salaryMin) > Number(p.salaryMax)
      ) {
        return setError(`Minimum salary is more than maximum in "${title}"`);
      }

      cleanPositions.push({
        title,
        vacancies: p.vacancies === "" ? undefined : Number(p.vacancies),
        salaryMin: p.salaryMin === "" ? undefined : Number(p.salaryMin),
        salaryMax: p.salaryMax === "" ? undefined : Number(p.salaryMax),
        note: p.note.trim(),
      });
    }
    if (cleanPositions.length === 0) {
      return setError("Please add at least one position");
    }

    const data = new FormData();
    data.append("title", form.title.trim());
    data.append("country", form.country.trim());
    data.append("employer", form.employer.trim());
    data.append("currency", form.currency.trim() || "INR");
    data.append("description", form.description.trim());
    data.append("applyNote", form.applyNote.trim());
    data.append("contactPhone", form.contactPhone.trim());
    data.append("contactEmail", form.contactEmail.trim());
    data.append("status", form.status);
    data.append("lastDate", form.lastDate); // khali = koi last date nahi
    data.append("isUrgent", String(isUrgent));
    data.append("positions", JSON.stringify(cleanPositions));
    data.append("highlights", JSON.stringify(highlights));
    data.append("benefits", JSON.stringify(benefits));
    data.append("requiredDocuments", JSON.stringify(documents));
    if (posterFile) data.append("poster", posterFile.file);
    else if (posterRemoved) data.append("removePoster", "true");

    setLoading(true);
    try {
      if (isEdit) {
        await updateJob(job._id, data);
        onSuccess("Job updated");
      } else {
        await createJob(data);
        onSuccess("Job posted");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-0 sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white sm:rounded-2xl w-full max-w-3xl h-full sm:h-auto sm:max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gray-100">
          <h3 className="font-display text-xl text-green-950">
            {isEdit ? "Edit Job" : "Post a New Job"}
          </h3>
          <button
            onClick={onClose}
            disabled={loading}
            aria-label="Close"
            className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col min-h-0 flex-1">
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-7">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Basics */}
            <section className="space-y-4">
              <SectionTitle>Job details</SectionTitle>

              <div>
                <label className={labelClass}>Job title *</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Urgent Requirement for Jordan"
                  className={inputClass}
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Country *</label>
                  <input
                    type="text"
                    name="country"
                    list="job-countries"
                    value={form.country}
                    onChange={handleChange}
                    placeholder="Select or type"
                    className={inputClass}
                  />
                  <datalist id="job-countries">
                    {countryOptions.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className={labelClass}>Currency</label>
                  <input
                    type="text"
                    name="currency"
                    list="job-currencies"
                    value={form.currency}
                    onChange={handleChange}
                    maxLength={10}
                    placeholder="AED"
                    className={inputClass}
                  />
                  <datalist id="job-currencies">
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className={labelClass}>Employer (optional)</label>
                  <input
                    type="text"
                    name="employer"
                    value={form.employer}
                    onChange={handleChange}
                    placeholder="e.g. Sweet Bakery Dubai"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* Positions */}
            <section className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <h4 className="font-display text-base text-green-950">
                  Positions &amp; salary *
                </h4>
                <button
                  type="button"
                  onClick={addPosition}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-green-800 hover:text-green-950"
                >
                  <Plus size={16} /> Add position
                </button>
              </div>

              <div className="space-y-3">
                {positions.map((p, index) => (
                  <div
                    key={p._key}
                    className="rounded-xl border border-gray-200 bg-gray-50/50 p-3 sm:p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                        Position {index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removePosition(p._key)}
                        disabled={positions.length === 1}
                        aria-label="Remove position"
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                      <div className="col-span-2 sm:col-span-3">
                        <label className={smallLabel}>Position name</label>
                        <input
                          type="text"
                          value={p.title}
                          onChange={(e) => updatePosition(p._key, "title", e.target.value)}
                          placeholder="e.g. Mason"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <label className={smallLabel}>Vacancies</label>
                        <input
                          type="number"
                          min="0"
                          value={p.vacancies}
                          onChange={(e) => updatePosition(p._key, "vacancies", e.target.value)}
                          placeholder="—"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <label className={smallLabel}>Min salary</label>
                        <input
                          type="number"
                          min="0"
                          value={p.salaryMin}
                          onChange={(e) => updatePosition(p._key, "salaryMin", e.target.value)}
                          placeholder="600"
                          className={inputClass}
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className={smallLabel}>Max salary</label>
                        <input
                          type="number"
                          min="0"
                          value={p.salaryMax}
                          onChange={(e) => updatePosition(p._key, "salaryMax", e.target.value)}
                          placeholder="800"
                          className={inputClass}
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-6">
                        <label className={smallLabel}>Note (optional)</label>
                        <input
                          type="text"
                          value={p.note}
                          maxLength={150}
                          onChange={(e) => updatePosition(p._key, "note", e.target.value)}
                          placeholder="e.g. Must have 2-year old license"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400">
                Only one salary? Put the same number in both Min and Max, or fill just one.
              </p>
            </section>

            {/* Lists */}
            <section className="space-y-5">
              <SectionTitle>Highlights, benefits &amp; documents</SectionTitle>
              <ListEditor
                label="Highlights (badges)"
                hint="Short badges shown on top, e.g. 150+ Vacancies, Immediate Departure"
                items={highlights}
                onChange={setHighlights}
                placeholder="Type a highlight and press Enter"
                max={8}
              />
              <ListEditor
                label="Benefits"
                hint="e.g. Free accommodation, Free transport, 2-year renewable visa"
                items={benefits}
                onChange={setBenefits}
                placeholder="Type a benefit and press Enter"
                max={20}
              />
              <ListEditor
                label="Required documents"
                hint="e.g. CV / Resume, Passport (front & back)"
                items={documents}
                onChange={setDocuments}
                placeholder="Type a document and press Enter"
                max={20}
              />
            </section>

            {/* Contact */}
            <section className="space-y-4">
              <SectionTitle>Description &amp; contact</SectionTitle>

              <div>
                <label className={labelClass}>Description (optional)</label>
                <textarea
                  name="description"
                  rows={3}
                  maxLength={2000}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Any extra details about the job"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div>
                <label className={labelClass}>How to apply (optional)</label>
                <input
                  type="text"
                  name="applyNote"
                  maxLength={300}
                  value={form.applyNote}
                  onChange={handleChange}
                  placeholder="e.g. Send your CV on WhatsApp"
                  className={inputClass}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Contact phone</label>
                  <input
                    type="text"
                    name="contactPhone"
                    value={form.contactPhone}
                    onChange={handleChange}
                    placeholder="Leave empty to use site default"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Contact email</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={form.contactEmail}
                    onChange={handleChange}
                    placeholder="Leave empty to use site default"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* Poster */}
            <section className="space-y-4">
              <SectionTitle>Poster (optional)</SectionTitle>
              <div className="flex items-start gap-4">
                {posterSrc ? (
                  <div className="relative w-28 sm:w-36 aspect-[3/4] rounded-xl overflow-hidden border border-gray-200 shrink-0">
                    <img src={posterSrc} alt="Poster" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={removePoster}
                      aria-label="Remove poster"
                      className="absolute right-2 top-2 w-7 h-7 rounded-full bg-white/90 text-red-600 flex items-center justify-center shadow hover:bg-red-600 hover:text-white transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="w-28 sm:w-36 aspect-[3/4] shrink-0 flex flex-col items-center justify-center gap-1.5 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-amber-400 hover:bg-amber-50/40 transition-colors text-center px-2">
                    <Upload size={20} className="text-gray-400" />
                    <span className="text-xs text-gray-500">Upload poster</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePoster}
                      className="hidden"
                    />
                  </label>
                )}
                <p className="text-xs text-gray-400 leading-relaxed">
                  If you already have a ready-made job poster, upload it here (JPG, PNG or
                  WebP, max 5MB). It will be shown on the job page along with the details.
                  Posters are not required, the website creates a clean job card from the
                  details above.
                </p>
              </div>
            </section>

            {/* Settings */}
            <section className="space-y-4">
              <SectionTitle>Visibility</SectionTitle>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="open">Open (live on website)</option>
                    <option value="closed">Closed</option>
                    <option value="draft">Draft (hidden)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Last date (optional)</label>
                  <input
                    type="date"
                    name="lastDate"
                    value={form.lastDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50/60 px-4 py-3 self-end">
                  <div>
                    <p className="text-sm font-medium text-green-950">Urgent</p>
                    <p className="text-xs text-gray-400">Shown first, with tag</p>
                  </div>
                  <ToggleSwitch checked={isUrgent} onChange={setIsUrgent} label="Urgent" />
                </div>
              </div>
              <p className="text-xs text-gray-400">
                After the last date, the job is hidden from the website automatically.
              </p>
            </section>
          </div>

          {/* Footer actions */}
          <div className="shrink-0 flex flex-col-reverse sm:flex-row gap-3 px-5 sm:px-6 py-4 border-t border-gray-100 bg-white sm:rounded-b-2xl">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-green-800 text-white font-semibold hover:bg-green-900 transition-colors disabled:opacity-60"
            >
              {loading && <Loader2 size={17} className="animate-spin" />}
              {loading ? "Saving..." : isEdit ? "Save Changes" : "Post Job"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default JobFormModal;