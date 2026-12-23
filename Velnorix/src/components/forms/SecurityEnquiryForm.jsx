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
import { isValidPhone } from "../../utils/validate";

const serviceOptions = [
  "Security Guards",
  "Bodyguards",
  "Security Training",
  "Industrial Labour Training",
  "Other",
];

const emptyForm = {
  name: "",
  phone: "",
  service: "",
  count: "",
  location: "",
  message: "",
};

export default function SecurityEnquiryForm() {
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
    if (!form.service) er.service = "Please select a service";
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    await submit({
      type: "security",
      name: form.name.trim(),
      phone: form.phone.trim(),
      subject: form.service,
      personnel: form.count || undefined,
      location: form.location.trim(),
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
        title="Enquiry sent!"
        text={`Thank you, ${form.name.trim()}. Our team will contact you on ${form.phone.trim()} about your ${form.service.toLowerCase()} requirement.`}
        whatsappMessage={`Hello Velnorix, I have sent a security enquiry on your website.\nName: ${form.name.trim()}\nService: ${form.service}`}
        onReset={handleReset}
        resetLabel="Send another enquiry"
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
        <Field label="Service Needed" required error={errors.service}>
          <select value={form.service} onChange={update("service")} className={inputClass}>
            <option value="">Select service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Number of Personnel">
          <input
            type="number"
            min="1"
            value={form.count}
            onChange={update("count")}
            placeholder="e.g. 5"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Location / City">
        <input
          type="text"
          value={form.location}
          onChange={update("location")}
          placeholder="Where do you need the service?"
          className={inputClass}
        />
      </Field>

      <Field label="Message (optional)">
        <textarea
          rows={3}
          maxLength={2000}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us about your requirement"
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
            Send Enquiry
            <Send size={17} className="transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}