import { Link } from "react-router-dom";
import { getAsset } from "../../utils/getAsset";

export default function BrandLogo({ onClick, className = "" }) {
  const logo = getAsset("logo-icon");

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Velnorix Manpower - Home"
      className={`group flex items-center gap-3 ${className}`}
    >
      {logo ? (
        <img
          src={logo}
          alt="Velnorix Manpower logo"
          className="h-12 w-auto drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-light to-gold-dark shadow-lg shadow-gold/30">
          <span className="font-display text-2xl font-bold text-navy">V</span>
        </div>
      )}

      <div className="leading-tight">
        <p className="font-display text-xl font-bold tracking-wide text-white">
          VELNORIX
        </p>
        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-gold-light">
          Manpower Pvt Ltd
        </p>
      </div>
    </Link>
  );
}