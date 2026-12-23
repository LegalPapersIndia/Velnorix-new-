import { useState, useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  FileEdit,
  Archive,
  Radio,
  Flame,
} from "lucide-react";
import {
  getAllJobsAdmin,
  deleteJob,
  updateJobStatus,
} from "../api/jobApi";
import JobFormModal from "../components/jobs/JobFormModal";
import ConfirmModal from "../components/common/ConfirmModal";
import ToggleSwitch from "../components/common/ToggleSwitch";

const todayUTC = () => new Date(new Date().toISOString().slice(0, 10));
const isExpired = (job) => !!job.lastDate && new Date(job.lastDate) < todayUTC();

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const totalVacancies = (job) =>
  job.positions.reduce((sum, p) => sum + (p.vacancies || 0), 0);

const statusStyle = {
  open: "bg-emerald-50 text-emerald-700 border-emerald-200",
  closed: "bg-gray-100 text-gray-600 border-gray-200",
  draft: "bg-amber-50 text-amber-700 border-amber-200",
};

const Thumb = ({ job }) =>
  job.poster?.url ? (
    <img
      src={job.poster.url}
      alt={job.title}
      className="w-11 h-14 rounded-lg object-cover shrink-0 border border-gray-100"
    />
  ) : (
    <div className="w-11 h-14 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
      <Briefcase size={16} className="text-gray-300" />
    </div>
  );

const StatusSelect = ({ job, onChange }) => (
  <select
    value={job.status}
    onChange={(e) => onChange(job, e.target.value)}
    aria-label="Change status"
    className={`text-xs font-semibold px-2.5 py-1.5 rounded-full border outline-none cursor-pointer ${statusStyle[job.status]}`}
  >
    <option value="open">Open</option>
    <option value="closed">Closed</option>
    <option value="draft">Draft</option>
  </select>
);

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(null);

  const showNotice = (type, message) => {
    setNotice({ type, message });
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 3000);
  };
  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  const fetchJobs = async (showLoader = true) => {
    if (showLoader) setLoading(true);
    setLoadError("");
    try {
      const { data } = await getAllJobsAdmin();
      setJobs(data.jobs);
    } catch (error) {
      setLoadError(error.response?.data?.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const countries = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.country))).sort(),
    [jobs]
  );

  const stats = useMemo(
    () => ({
      total: jobs.length,
      live: jobs.filter((j) => j.status === "open" && !isExpired(j)).length,
      draft: jobs.filter((j) => j.status === "draft").length,
      closed: jobs.filter(
        (j) => j.status === "closed" || (j.status === "open" && isExpired(j))
      ).length,
    }),
    [jobs]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((j) => {
      if (
        q &&
        !j.title.toLowerCase().includes(q) &&
        !j.country.toLowerCase().includes(q) &&
        !j.employer?.toLowerCase().includes(q) &&
        !j.positions.some((p) => p.title.toLowerCase().includes(q))
      )
        return false;
      if (statusFilter !== "all" && j.status !== statusFilter) return false;
      if (countryFilter !== "all" && j.country !== countryFilter) return false;
      return true;
    });
  }, [jobs, search, statusFilter, countryFilter]);

  const openAdd = () => {
    setEditingJob(null);
    setModalOpen(true);
  };
  const openEdit = (job) => {
    setEditingJob(job);
    setModalOpen(true);
  };
  const handleSaved = (message) => {
    setModalOpen(false);
    showNotice("success", message);
    fetchJobs(false);
  };

  // Instant UI update, revert if the API fails
  const patchJob = async (job, changes, previous) => {
    setJobs((prev) => prev.map((j) => (j._id === job._id ? { ...j, ...changes } : j)));
    try {
      await updateJobStatus(job._id, changes);
    } catch (error) {
      setJobs((prev) => prev.map((j) => (j._id === job._id ? { ...j, ...previous } : j)));
      showNotice("error", error.response?.data?.message || "Could not update job");
    }
  };

  const handleStatus = (job, status) =>
    patchJob(job, { status }, { status: job.status });
  const handleUrgent = (job, value) =>
    patchJob(job, { isUrgent: value }, { isUrgent: job.isUrgent });

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteJob(deleteTarget._id);
      setJobs((prev) => prev.filter((j) => j._id !== deleteTarget._id));
      setDeleteTarget(null);
      showNotice("success", "Job deleted");
    } catch (error) {
      showNotice("error", error.response?.data?.message || "Could not delete job");
    } finally {
      setDeleting(false);
    }
  };

  const statCards = [
    { label: "Total Jobs", value: stats.total, icon: Briefcase },
    { label: "Live on Site", value: stats.live, icon: Radio },
    { label: "Draft", value: stats.draft, icon: FileEdit },
    { label: "Closed / Expired", value: stats.closed, icon: Archive },
  ];

  const selectClass =
    "px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-green-950 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all";

  const LastDate = ({ job }) =>
    job.lastDate ? (
      <span className="inline-flex items-center gap-1.5">
        {formatDate(job.lastDate)}
        {isExpired(job) && (
          <span className="text-[10px] font-semibold uppercase bg-red-50 text-red-600 px-1.5 py-0.5 rounded">
            Expired
          </span>
        )}
      </span>
    ) : (
      <span className="text-gray-400">No limit</span>
    );

  return (
    <div>
      {/* Notice */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-5 right-5 z-[70] flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl text-sm font-medium text-white ${
              notice.type === "error" ? "bg-red-600" : "bg-green-950"
            }`}
          >
            {notice.type === "error" ? (
              <AlertCircle size={17} />
            ) : (
              <CheckCircle2 size={17} className="text-amber-400" />
            )}
            {notice.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-green-950 mb-1">Jobs</h1>
          <p className="text-gray-500 text-sm">
            Post and manage job openings shown on the website.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 bg-green-800 text-white font-medium px-5 py-2.5 rounded-xl hover:bg-green-900 transition-colors shrink-0"
        >
          <Plus size={18} />
          Post Job
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {statCards.map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-green-950 flex items-center justify-center shrink-0">
              <s.icon size={18} className="text-amber-400" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xl text-green-950 leading-tight">{s.value}</p>
              <p className="text-xs text-gray-400 truncate">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1 md:max-w-xs">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, country, position..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all text-sm"
          />
        </div>
        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className={selectClass}
        >
          <option value="all">All countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={selectClass}
        >
          <option value="all">All status</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-green-800 border-t-amber-400 rounded-full animate-spin" />
          </div>
        ) : loadError ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <AlertCircle size={32} className="text-red-300 mb-3" />
            <p className="text-gray-500 mb-4">{loadError}</p>
            <button
              onClick={() => fetchJobs()}
              className="px-5 py-2 rounded-xl bg-green-800 text-white text-sm font-medium hover:bg-green-900"
            >
              Try again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <Briefcase size={32} className="text-gray-300 mb-3" />
            <p className="text-gray-400">
              {jobs.length === 0
                ? "No jobs yet. Click “Post Job” to create your first one."
                : "No jobs match your filters."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-4 font-medium text-gray-500">Job</th>
                    <th className="text-left px-4 py-4 font-medium text-gray-500">Country</th>
                    <th className="text-left px-4 py-4 font-medium text-gray-500">Positions</th>
                    <th className="text-left px-4 py-4 font-medium text-gray-500">Last date</th>
                    <th className="text-left px-4 py-4 font-medium text-gray-500">Status</th>
                    <th className="text-center px-3 py-4 font-medium text-gray-500">Urgent</th>
                    <th className="text-right px-5 py-4 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((job) => (
                    <motion.tr
                      key={job._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Thumb job={job} />
                          <div className="min-w-0 max-w-[260px]">
                            <p className="font-medium text-green-950 truncate flex items-center gap-1.5">
                              {job.isUrgent && <Flame size={14} className="text-red-500 shrink-0" />}
                              {job.title}
                            </p>
                            {job.employer && (
                              <p className="text-xs text-gray-400 truncate">{job.employer}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-gray-600">{job.country}</td>
                      <td className="px-4 py-4 text-gray-600">
                        {job.positions.length} role{job.positions.length > 1 ? "s" : ""}
                        {totalVacancies(job) > 0 && (
                          <span className="text-gray-400"> · {totalVacancies(job)} vacancies</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        <LastDate job={job} />
                      </td>
                      <td className="px-4 py-4">
                        <StatusSelect job={job} onChange={handleStatus} />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <ToggleSwitch
                          size="sm"
                          label="Urgent"
                          checked={job.isUrgent}
                          onChange={(v) => handleUrgent(job, v)}
                        />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEdit(job)}
                            aria-label={`Edit ${job.title}`}
                            className="p-2 rounded-lg text-green-700 hover:bg-green-50 transition-colors"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(job)}
                            aria-label={`Delete ${job.title}`}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-gray-100">
              {filtered.map((job) => (
                <div key={job._id} className="p-4">
                  <div className="flex items-start gap-3">
                    <Thumb job={job} />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-green-950 flex items-center gap-1.5">
                        {job.isUrgent && <Flame size={14} className="text-red-500 shrink-0" />}
                        {job.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {job.country}
                        {job.employer ? ` · ${job.employer}` : ""}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {job.positions.length} role{job.positions.length > 1 ? "s" : ""}
                        {totalVacancies(job) > 0 && ` · ${totalVacancies(job)} vacancies`}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Last date: <LastDate job={job} />
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        onClick={() => openEdit(job)}
                        aria-label={`Edit ${job.title}`}
                        className="p-2 rounded-lg text-green-700 hover:bg-green-50"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(job)}
                        aria-label={`Delete ${job.title}`}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 rounded-xl bg-gray-50 px-3 py-2.5">
                    <StatusSelect job={job} onChange={handleStatus} />
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-gray-500">Urgent</span>
                      <ToggleSwitch
                        size="sm"
                        label="Urgent"
                        checked={job.isUrgent}
                        onChange={(v) => handleUrgent(job, v)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Add / Edit */}
      {modalOpen && (
        <JobFormModal
          job={editingJob}
          countries={countries}
          onClose={() => setModalOpen(false)}
          onSuccess={handleSaved}
        />
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Job?"
          message={`Are you sure you want to delete "${deleteTarget.title}"? Its poster will also be removed. This cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default Jobs;