const ToggleSwitch = ({ checked, onChange, label, disabled = false, size = "md" }) => {
  const small = size === "sm";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200 disabled:opacity-50 ${
        small ? "h-5 w-9" : "h-6 w-11"
      } ${checked ? "bg-green-800" : "bg-gray-300"}`}
    >
      <span
        className={`inline-block rounded-full bg-white shadow transition-transform duration-200 ${
          small ? "h-4 w-4" : "h-5 w-5"
        } ${
          checked
            ? small
              ? "translate-x-[18px]"
              : "translate-x-[22px]"
            : "translate-x-0.5"
        }`}
      />
    </button>
  );
};

export default ToggleSwitch;