const styles = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-amber-50 text-amber-700 border-amber-200",
  shortlisted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
  closed: "bg-gray-100 text-gray-600 border-gray-200",
  confirmed: "bg-indigo-50 text-indigo-700 border-indigo-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-block text-xs font-semibold capitalize px-2.5 py-1 rounded-full border ${
      styles[status] || styles.closed
    }`}
  >
    {status}
  </span>
);

export default StatusBadge;