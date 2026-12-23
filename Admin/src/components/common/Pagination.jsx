import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ page, pages, total, onChange }) => (
  <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-t border-gray-100 bg-gray-50/50 text-sm">
    <p className="text-gray-500">
      <span className="font-semibold text-green-950">{total}</span>{" "}
      {total === 1 ? "result" : "results"}
    </p>

    {pages > 1 && (
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-amber-400 disabled:opacity-40 disabled:hover:border-gray-200"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="text-gray-500 px-1">
          Page <span className="font-semibold text-green-950">{page}</span> of {pages}
        </span>
        <button
          onClick={() => onChange(page + 1)}
          disabled={page >= pages}
          aria-label="Next page"
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-amber-400 disabled:opacity-40 disabled:hover:border-gray-200"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    )}
  </div>
);

export default Pagination;