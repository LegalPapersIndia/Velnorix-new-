import { useState } from "react";
import { Loader2, Send } from "lucide-react";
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

const enquiryTypes = [
  "Manpower Supply",
  "Recruitment & Placement",
  "Security Services",
  "Valley Dry Fruits / Bulk Orders",
  "Other",
];

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  company: "",
  type: "",
  message: "",
};

export default function ContactEnquiryForm() {
  const [form, setForm] = useState(emptyForm);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState({});

  const { status, error, submit, reset } = useSubmit((data) =>
    apiPost("/enquiries", data)
  );

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!isValidPhone(form.phone)) er.phone = "Enter a valid 10-digit mobile number";
    if (form.email && !isEmail(form.email.trim())) er.email = "Enter a valid email address";
    if (!form.type) er.type = "Please select an enquiry type";
    if (!form.message.trim()) er.message = "Please tell us your requirement";
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    await submit({
      type: "contact",
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      subject: form.type,
      message: form.message.trim(),
      website: trap,
    });
  };

  const handleReset = () => {
    setForm(emptyForm);
    setErrors({});
    reset();
  };

  if (status === "success") {
    return (
      <SubmitSuccess
        title="Message sent!"
        text={`Thank you, ${form.name.trim()}. We have received your enquiry and our team will get back to you on ${form.phone.trim()} soon.`}
        whatsappMessage={`Hello Velnorix, I have sent an enquiry on your website.\nName: ${form.name.trim()}\nEnquiry: ${form.type}`}
        onReset={handleReset}
        resetLabel="Send another message"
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
            placeholder="Your name"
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

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            className={inputClass}
          />
        </Field>
        <Field label="Company / Organisation">
          <input
            type="text"
            value={form.company}
            onChange={update("company")}
            placeholder="Your company name"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Enquiry Type" required error={errors.type}>
        <select value={form.type} onChange={update("type")} className={inputClass}>
          <option value="">Select enquiry type</option>
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Your Message" required error={errors.message}>
        <textarea
          rows={4}
          maxLength={2000}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us about your requirement (roles, number of people, location, timeline)"
          className={`${inputClass} resize-none`}
        />
      </Field>

      <button
        type="submit"
        disabled={sending}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message
            <Send size={17} className="transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}