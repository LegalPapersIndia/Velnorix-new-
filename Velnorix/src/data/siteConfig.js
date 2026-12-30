export const siteConfig = {
  name: "Velnorix Manpower Pvt Ltd",
  shortName: "Velnorix",
  tagline: "Manpower. Recruitment. Security.",
  email: "Velnorixmanpower@gmail.com",
  // TODO: client se asli number lekar replace karna (format: 91XXXXXXXXXX)
  whatsappNumber: "+917719478948",
  phone: "+91 7719478948",
  address: "SCO 126, Top Floor, Phase 7, Sector 61, Mohali, Punjab - 160062",
  city: "Mohali, Punjab",
};

/*
  Social media links.
  TODO: Jab links ban jayein, "#" ki jagah asli URL daal dena.
  Example: url: "https://www.instagram.com/velnorixmanpower"
*/
export const socialLinks = [
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/velnorixmanpower/" },
  { key: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61597966342077" },
  { key: "twitter", label: "X (Twitter)", url: "https://x.com/VelnorixManpow" },
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/velnorix-manpower-86054b457/" },
];

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Recruitment", path: "/recruitment" },
    { label: "Jobs", path: "/jobs" },
  { label: "Security", path: "/security" },
  { label: "Dry Fruits", path: "/shop" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const getWhatsAppLink = (message = "") =>
  `https://wa.me/${siteConfig.whatsappNumber}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;