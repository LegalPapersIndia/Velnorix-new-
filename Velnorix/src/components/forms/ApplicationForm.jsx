import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Upload, FileText, X, Send } from "lucide-react";
import { apiPost } from "../../api/client";
import useSubmit from "../../hooks/useSubmit";
import {
  Field,
  inputClass,
  Honeypot,
  ErrorBanner,
  SubmitSuccess,
} from "./FormParts";
import { isValidPhone, isEmail } from "../../utils/validate";

const categories = [
  "Managerial",
  "Professional / Executive",
  "Skilled Worker",
  "Semi-Skilled / Unskilled",
  "Technical",
  "Security",
  "Other",
];
const experiences = ["Fresher", "1-3 years", "3-5 years", "5+ years"];
const locations = ["India", "Abroad", "India or Abroad"];

const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_SIZE = 5 * 1024 * 1024;

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  category: "",
  position: "",
  experience: "",
  preferredLocation: "",
  message: "",
};

export default function ApplicationForm({ job = null }) {
  const [form, setForm] = useState(emptyForm);
  const [cv, setCv] = useState(null);
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState({});
  const fileRef = useRef(null);

  const { status, error, submit, reset } = useSubmit((data) =>
    apiPost("/applications", data)
  );

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!CV_TYPES.includes(file.type)) {
      setErrors((er) => ({ ...er, cv: "Please upload a PDF, DOC or DOCX file" }));
      return;
    }
    if (file.size > MAX_SIZE) {
      setErrors((er) => ({ ...er, cv: "File is too large (max 5MB)" }));
      return;
    }
    setErrors((er) => ({ ...er, cv: undefined }));
    setCv(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!isValidPhone(form.phone)) er.phone = "Enter a valid 10-digit mobile number";
    if (form.email && !isEmail(form.email.trim())) er.email = "Enter a valid email address";
    if (!job && !form.position.trim()) er.position = "Please enter the position you want";
    if (!consent) er.consent = "Please accept to continue";
    setErrors((prev) => ({ cv: prev.cv, ...er }));
    if (Object.keys(er).length > 0) return;

    const data = new FormData();
    data.append("name", form.name.trim());
    data.append("phone", form.phone.trim());
    data.append("email", form.email.trim());
    data.append("position", form.position.trim());
    data.append("message", form.message.trim());
    data.append("experience", form.experience);
    if (!job) {
      data.append("category", form.category);
      data.append("preferredLocation", form.preferredLocation);
    }
    if (job) data.append("jobId", job._id);
    if (cv) data.append("cv", cv);
    data.append("consent", "true");
    data.append("website", trap);

    await submit(data);
  };

  const handleReset = () => {
    setForm(emptyForm);
    setCv(null);
    setConsent(false);
    setErrors({});
    reset();
  };

  if (status === "success") {
    return (
      <SubmitSuccess
        title="Application submitted!"
        text={`Thank you, ${form.name.trim()}. Our recruitment team will review your profile and contact you on ${form.phone.trim()}.`}
        whatsappMessage={`Hello Velnorix, I have submitted my application on your website${
          job ? ` for: ${job.title}` : ""
        }.\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}`}
        onReset={job ? undefined : handleReset}
        resetLabel="Submit another application"
      />
    );
  }

  const sending = status === "loading";

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      <Honeypot value={trap} onChange={setTrap} />
      <ErrorBanner message={error} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="Your full name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone Number" required error={errors.phone}>
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="10-digit mobile number"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Email" error={errors.email}>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          className={inputClass}
        />
      </Field>

      {job ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {job.positions.length > 1 && (
            <Field label="Position applying for">
              <select value={form.position} onChange={update("position")} className={inputClass}>
                <option value="">Select position</option>
                {job.positions.map((p) => (
                  <option key={p.title} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field label="Experience">
            <select value={form.experience} onChange={update("experience")} className={inputClass}>
              <option value="">Select experience</option>
              {experiences.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </Field>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Job Category">
              <select value={form.category} onChange={update("category")} className={inputClass}>
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Position / Job Role" required error={errors.position}>
              <input
                type="text"
                value={form.position}
                onChange={update("position")}
                placeholder="e.g. Electrician, Accountant"
                className={inputClass}
              />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Experience">
              <select value={form.experience} onChange={update("experience")} className={inputClass}>
                <option value="">Select experience</option>
                {experiences.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Preferred Location">
              <select
                value={form.preferredLocation}
                onChange={update("preferredLocation")}
                className={inputClass}
              >
                <option value="">Select location</option>
                {locations.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </>
      )}

      <Field label="Message (optional)">
        <textarea
          rows={3}
          maxLength={1500}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us a little about your skills or requirements"
          className={`${inputClass} resize-none`}
        />
      </Field>

      {/* CV upload */}
      <Field label="Upload CV (optional)" error={errors.cv}>
        {cv ? (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <FileText size={20} className="shrink-0 text-gold-dark" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-navy">{cv.name}</p>
                <p className="text-xs text-charcoal/50">
                  {(cv.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCv(null)}
              aria-label="Remove CV"
              className="shrink-0 rounded-full p-1.5 text-charcoal/50 transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full flex-col items-center gap-1.5 rounded-xl border-2 border-dashed border-navy/15 bg-cream px-4 py-6 text-center transition-colors hover:border-gold hover:bg-gold/5"
          >
            <Upload size={22} className="text-charcoal/40" />
            <span className="text-sm font-medium text-navy">Click to choose your CV</span>
            <span className="text-xs text-charcoal/50">PDF, DOC or DOCX, max 5MB</span>
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFile}
          className="hidden"
        />
      </Field>

      {/* Consent */}
      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors((er) => ({ ...er, consent: undefined }));
            }}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy/30 accent-[#0B1F3A]"
          />
          <span className="text-xs leading-relaxed text-charcoal/70">
            I agree to share my details (and CV, if attached) with Velnorix Manpower for job
            and recruitment purposes. I have read the{" "}
            <Link to="/privacy" target="_blank" className="font-semibold text-gold-dark underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <span className="mt-1 block text-xs text-red-600">{errors.consent}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={sending}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Submitting...
          </>
        ) : (
          <>
            Submit Application
            <Send size={17} className="transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}