import { useState } from "react";
import { ShieldCheck } from "lucide-react";

const BrandMark = ({ size = 36, className = "" }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-lg bg-amber-400/15 flex items-center justify-center ${className}`}
      >
        <ShieldCheck size={size * 0.5} className="text-amber-400" />
      </div>
    );
  }

  return (
    <img
      src="/favicon.png"
      alt="Velnorix"
      onError={() => setFailed(true)}
      style={{ height: size }}
      className={`w-auto object-contain ${className}`}
    />
  );
};

export default BrandMark;