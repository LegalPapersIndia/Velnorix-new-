import { useEffect, useState } from "react";
import {
  Search,
  Download,
  Paperclip,
  Trash2,
  FileText,
  Loader2,
  Inbox,
  AlertCircle,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  UserRound,
  CalendarClock,
  Layers,
} from "lucide-react";
import {
  getApplications,
  updateApplication,
  deleteApplication,
  downloadApplicationCv,
} from "../api/inboxApi";
import { getAllJobsAdmin } from "../api/jobApi";
import useInbox from "../hooks/useInbox";
import useNotice from "../hooks/useNotice";
import { useStats } from "../context/StatsContext";
import Drawer from "../components/common/Drawer";
import ConfirmModal from "../components/common/ConfirmModal";
import NoticeToast from "../components/common/NoticeToast";
import Pagination from "../components/common/Pagination";
import StatusTabs from "../components/common/StatusTabs";
import StatusBadge from "../components/common/StatusBadge";
import InfoRow from "../components/inbox/InfoRow";
import ContactButtons from "../components/inbox/ContactButtons";
import NotesEditor from "../components/inbox/NotesEditor";
import { downloadCsv } from "../utils/exportCsv";
import { formatDateTime, formatSize, timeAgo } from "../utils/format";

const STATUSES = ["new", "contacted", "shortlisted", "rejected"];

const readBlobError = async (err) => {
  try {
    const text = await err.response.data.text();
    return JSON.parse(text).message;
  } catch {
    return null;
  }
};

const Applications = () => {
  const inbox = useInbox(getApplications, "applications", { status: "", job: "" });
  const { refresh: refreshStats } = useStats();
  const [notice, showNotice] = useNotice();

  const [jobs, setJobs] = useState([]);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [exporting, setExporting] = useState(false);

  // Job filter ke options
  useEffect(() => {
    getAllJobsAdmin()
      .then(({ data }) => setJobs(data.jobs))
      .catch(() => {});
  }, []);

  const counts = inbox.counts;
  const allCount = STATUSES.reduce((sum, s) => sum + (counts[s] || 0), 0);
  const tabs = [
    { key: "", label: "All", count: allCount },
    ...STATUSES.map((s) => ({
      key: s,
      label: s.charAt(0).toUpperCase() + s.slice(1),
      count: counts[s] || 0,
    })),
  ];

  // ---------- actions ----------
  const applyUpdate = (updated) => {
    inbox.patchItem(updated._id, updated);
    setSelected(updated);
    inbox.refresh(); // counts update
    refreshStats(); // sidebar badge
  };

  const handleStatus = async (app, status) => {
    if (app.status === status) return;
    try {
      const { data } = await updateApplication(app._id, { status });
      applyUpdate(data.application);
      showNotice("success", `Marked as ${status}`);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not update status");
    }
  };

  const handleSaveNotes = async (app, notes) => {
    try {
      const { data } = await updateApplication(app._id, { notes });
      inbox.patchItem(app._id, data.application);
      setSelected(data.application);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not save notes");
      throw err;
    }
  };

  const handleDownload = async (app) => {
    setDownloading(true);
    try {
      const res = await downloadApplicationCv(app._id);
      const ext = app.cv.publicId.slice(app.cv.publicId.lastIndexOf("."));
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${app.name.replace(/[^\w\- ]+/g, "").trim() || "candidate"}-CV${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      showNotice("error", (await readBlobError(err)) || "Could not download the CV");
    } finally {
      setDownloading(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteApplication(deleteTarget._id);
      inbox.removeItem(deleteTarget._id);
      setDeleteTarget(null);
      setSelected(null);
      inbox.refresh();
      refreshStats();
      showNotice("success", "Application deleted");
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not delete application");
    } finally {
      setDeleting(false);
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const rows = [];
      let page = 1;
      let pages = 1;
      do {
        const params = {
          page,
          limit: 100,
          status: inbox.filters.status || undefined,
          job: inbox.filters.job || undefined,
          search: inbox.search || undefined,
        };
        const { data } = await getApplications(params);
        rows.push(...data.applications);
        pages = data.pages;
        page += 1;
      } while (page <= pages && page <= 50);

      if (rows.length === 0) {
        showNotice("error", "Nothing to export");
        return;
      }

      downloadCsv(
        `applications-${new Date().toISOString().slice(0, 10)}.csv`,
        [
          { label: "Applied on", value: (r) => formatDateTime(r.createdAt) },
          { label: "Name", value: (r) => r.name },
          { label: "Phone", value: (r) => r.phone },
          { label: "Email", value: (r) => r.email },
          { label: "Job", value: (r) => r.jobTitle },
          { label: "Country", value: (r) => r.jobCountry },
          { label: "Position", value: (r) => r.position },
          { label: "Category", value: (r) => r.category },
          { label: "Experience", value: (r) => r.experience },
          { label: "Preferred location", value: (r) => r.preferredLocation },
          { label: "Status", value: (r) => r.status },
          { label: "CV attached", value: (r) => (r.cv ? "Yes" : "No") },
          { label: "Message", value: (r) => r.message },
          { label: "Notes", value: (r) => r.notes },
        ],
        rows
      );
      showNotice("success", `Exported ${rows.length} application${rows.length > 1 ? "s" : ""}`);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Export failed");
    } finally {
      setExporting(false);
    }
  };

  const selectClass =
    "px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-green-950 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all";

  const showSpinner = inbox.loading && inbox.items.length === 0;

  return (
    <div>
      <NoticeToast notice={notice} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-green-950 mb-1">
            Applications
          </h1>
          <p className="text-gray-500 text-sm">
            Job applications and CVs submitted through the website.
          </p>
        </div>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="inline-flex items-center justify-center gap-2 border border-gray-200 bg-white text-green-950 font-medium px-5 py-2.5 rounded-xl hover:border-amber-400 transition-colors shrink-0 disabled:opacity-60"
        >
          {exporting ? <Loader2 size={17} className="animate-spin" /> : <Download size={17} />}
          Export CSV
        </button>
      </div>

      {/* Tabs */}
      <StatusTabs
        tabs={tabs}
        active={inbox.filters.status}
        onChange={(key) => inbox.setFilter("status", key)}
      />

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 my-5">
        <div className="relative flex-1 md:max-w-sm">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={inbox.searchInput}
            onChange={(e) => inbox.setSearchInput(e.target.value)}
            placeholder="Search name, phone, email, job..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all text-sm"
          />
        </div>
        <select
          value={inbox.filters.job}
          onChange={(e) => inbox.setFilter("job", e.target.value)}
          className={selectClass}
        >
          <option value="">All jobs</option>
          {jobs.map((j) => (
            <option key={j._id} value={j._id}>
              {j.title}
            </option>
          ))}
        </select>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        {showSpinner ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-green-800 border-t-amber-400 rounded-full animate-spin" />
          </div>
        ) : inbox.error ? (
          <div className="flex flex-col items-center py-16 text-center px-4">
            <AlertCircle size={32} className="text-red-300 mb-3" />
            <p className="text-gray-500 mb-4">{inbox.error}</p>
            <button
              onClick={inbox.refresh}
              className="px-5 py-2 rounded-xl bg-green-800 text-white text-sm font-medium hover:bg-green-900"
            >
              Try again
            </button>
          </div>
        ) : inbox.items.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center px-4">
            <Inbox size={34} className="text-gray-300 mb-3" />
            <p className="text-gray-400">
              {allCount === 0
                ? "No applications yet. They will appear here when candidates apply."
                : "No applications match your filters."}
            </p>
          </div>
        ) : (
          <>
            <ul className={`divide-y divide-gray-100 transition-opacity ${inbox.loading ? "opacity-60" : ""}`}>
              {inbox.items.map((app) => {
                const isNew = app.status === "new";
                return (
                  <li key={app._id}>
                    <button
                      onClick={() => setSelected(app)}
                      className="w-full text-left px-4 sm:px-5 py-4 hover:bg-gray-50/70 transition-colors grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_auto] md:items-center"
                    >
                      {/* Candidate */}
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-10 h-10 rounded-full bg-green-950 text-amber-400 flex items-center justify-center font-display text-lg shrink-0">
                          {app.name.charAt(0).toUpperCase()}
                          {isNew && (
                            <span className="absolute -right-0.5 -top-0.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className={`truncate ${isNew ? "font-semibold" : "font-medium"} text-green-950`}>
                            {app.name}
                          </p>
                          <p className="text-xs text-gray-400 truncate">{app.phone}</p>
                        </div>
                      </div>

                      {/* Job */}
                      <div className="min-w-0 text-sm">
                        <p className="text-green-950 truncate">
                          {app.jobTitle || app.position || "General application"}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {[app.jobTitle ? app.position : null, app.jobCountry]
                            .filter(Boolean)
                            .join(" · ") || (app.jobTitle ? "" : "Recruitment form")}
                        </p>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-3 md:justify-end">
                        {app.cv && <Paperclip size={15} className="text-gray-400" />}
                        <span className="text-xs text-gray-400 whitespace-nowrap">
                          {timeAgo(app.createdAt)}
                        </span>
                        <StatusBadge status={app.status} />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
            <Pagination
              page={inbox.page}
              pages={inbox.pages}
              total={inbox.total}
              onChange={inbox.setPage}
            />
          </>
        )}
      </div>

      {/* Detail drawer */}
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || ""}
        subtitle={selected ? `Applied ${formatDateTime(selected.createdAt)}` : ""}
        footer={
          selected && (
            <button
              onClick={() => setDeleteTarget(selected)}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              <Trash2 size={16} /> Delete application
            </button>
          )
        }
      >
        {selected && (
          <>
            <ContactButtons
              phone={selected.phone}
              email={selected.email}
              message={`Hello ${selected.name}, this is Velnorix Manpower regarding your application${
                selected.jobTitle ? ` for ${selected.jobTitle}` : ""
              }.`}
            />

            {/* Status */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Status
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatus(selected, s)}
                    className={`py-2 rounded-xl text-sm font-medium capitalize border transition-all ${
                      selected.status === s
                        ? "bg-green-950 text-white border-green-950"
                        : "bg-white text-gray-600 border-gray-200 hover:border-amber-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Candidate */}
            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                Candidate
              </p>
              <InfoRow icon={Phone} label="Phone" value={selected.phone} href={`tel:${selected.phone}`} />
              <InfoRow icon={Mail} label="Email" value={selected.email} href={`mailto:${selected.email}`} />
              <InfoRow icon={UserRound} label="Experience" value={selected.experience} />
              <InfoRow icon={MapPin} label="Preferred location" value={selected.preferredLocation} />
              <InfoRow icon={Layers} label="Category" value={selected.category} />
            </div>

            {/* Applied for */}
            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                Applied for
              </p>
              <InfoRow
                icon={Briefcase}
                label="Job"
                value={selected.jobTitle || "General application (no specific job)"}
              />
              <InfoRow icon={Layers} label="Position" value={selected.position} />
              <InfoRow icon={MapPin} label="Country" value={selected.jobCountry} />
              <InfoRow
                icon={CalendarClock}
                label="Source"
                value={selected.source === "job" ? "Job detail page" : "Recruitment page"}
              />
            </div>

            {/* Message */}
            {selected.message && (
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Message
                </p>
                <p className="text-sm text-green-950 bg-gray-50 rounded-xl p-4 whitespace-pre-line break-words">
                  {selected.message}
                </p>
              </div>
            )}

            {/* CV */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                CV / Resume
              </p>
              {selected.cv ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-green-950 flex items-center justify-center shrink-0">
                      <FileText size={18} className="text-amber-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-green-950 truncate">
                        {selected.cv.originalName || "CV"}
                      </p>
                      <p className="text-xs text-gray-400">{formatSize(selected.cv.size)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(selected)}
                    disabled={downloading}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-800 text-white text-sm font-medium hover:bg-green-900 transition-colors shrink-0 disabled:opacity-60"
                  >
                    {downloading ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Download size={15} />
                    )}
                    Download
                  </button>
                </div>
              ) : (
                <p className="text-sm text-gray-400">No CV attached.</p>
              )}
            </div>

            {/* Notes */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Your notes
              </p>
              <NotesEditor
                key={selected._id}
                value={selected.notes}
                onSave={(text) => handleSaveNotes(selected, text)}
              />
            </div>
          </>
        )}
      </Drawer>

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Application?"
          message={`Delete the application from "${deleteTarget.name}"? Their CV will also be permanently removed. This cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default Applications;