import { Phone, MessageCircle, Mail } from "lucide-react";
import { waLink } from "../../utils/format";

const base =
  "flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-colors";

const ContactButtons = ({ phone, email, message }) => (
  <div className="grid grid-cols-3 gap-2">
    <a
      href={`tel:${phone}`}
      className={`${base} border border-gray-200 text-green-950 hover:border-amber-400`}
    >
      <Phone size={16} /> Call
    </a>
    <a
      href={waLink(phone, message)}
      target="_blank"
      rel="noreferrer"
      className={`${base} bg-[#25D366] text-white hover:bg-[#1fb857]`}
    >
      <MessageCircle size={16} /> WhatsApp
    </a>
    {email ? (
      <a
        href={`mailto:${email}`}
        className={`${base} border border-gray-200 text-green-950 hover:border-amber-400`}
      >
        <Mail size={16} /> Email
      </a>
    ) : (
      <span className={`${base} border border-gray-100 text-gray-300 cursor-not-allowed`}>
        <Mail size={16} /> Email
      </span>
    )}
  </div>
);

export default ContactButtons;