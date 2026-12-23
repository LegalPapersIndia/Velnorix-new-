export const isValidPhone = (value) => {
  const digits = String(value)
    .replace(/\D/g, "")
    .replace(/^91(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits);
};

export const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value);