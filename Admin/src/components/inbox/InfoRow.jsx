const InfoRow = ({ icon: Icon, label, value, href }) => {
  if (!value) return null;
  const content = (
    <p className="text-sm font-medium text-green-950 break-words">{value}</p>
  );

  return (
    <div className="flex items-start gap-3">
      {Icon && (
        <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
          <Icon size={16} className="text-green-800" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-0.5">
          {label}
        </p>
        {href ? (
          <a href={href} className="hover:text-amber-600 transition-colors">
            {content}
          </a>
        ) : (
          content
        )}
      </div>
    </div>
  );
};

export default InfoRow;