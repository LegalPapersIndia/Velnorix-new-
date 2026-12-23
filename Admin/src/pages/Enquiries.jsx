import { useState } from "react";
import {
  Search,
  Download,
  Trash2,
  Loader2,
  Inbox,
  AlertCircle,
  Phone,
  Mail,
  Building2,
  MapPin,
  Users,
  Tag,
} from "lucide-react";
import { getEnquiries, updateEnquiry, deleteEnquiry } from "../api/inboxApi";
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
import { formatDateTime, timeAgo } from "../utils/format";

const STATUSES = ["new", "contacted", "closed"];

const TypePill = ({ type }) => (
  <span
    className={`inline-block text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md ${
      type === "security" ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-800"
    }`}
  >
    {type === "security" ? "Security" : "Contact"}
  </span>
);

const Enquiries = () => {
  const inbox = useInbox(getEnquiries, "enquiries", { status: "", type: "" });
  const { refresh: refreshStats } = useStats();
  const [notice, showNotice] = useNotice();

  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);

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

  const applyUpdate = (updated) => {
    inbox.patchItem(updated._id, updated);
    setSelected(updated);
    inbox.refresh();
    refreshStats();
  };

  const handleStatus = async (item, status) => {
    if (item.status === status) return;
    try {
      const { data } = await updateEnquiry(item._id, { status });
      applyUpdate(data.enquiry);
      showNotice("success", `Marked as ${status}`);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not update status");
    }
  };

  const handleSaveNotes = async (item, notes) => {
    try {
      const { data } = await updateEnquiry(item._id, { notes });
      inbox.patchItem(item._id, data.enquiry);
      setSelected(data.enquiry);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not save notes");
      throw err;
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteEnquiry(deleteTarget._id);
      inbox.removeItem(deleteTarget._id);
      setDeleteTarget(null);
      setSelected(null);
      inbox.refresh();
      refreshStats();
      showNotice("success", "Enquiry deleted");
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not delete enquiry");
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
        const { data } = await getEnquiries({
          page,
          limit: 100,
          status: inbox.filters.status || undefined,
          type: inbox.filters.type || undefined,
          search: inbox.search || undefined,
        });
        rows.push(...data.enquiries);
        pages = data.pages;
        page += 1;
      } while (page <= pages && page <= 50);

      if (rows.length === 0) {
        showNotice("error", "Nothing to export");
        return;
      }

      downloadCsv(
        `enquiries-${new Date().toISOString().slice(0, 10)}.csv`,
        [
          { label: "Received on", value: (r) => formatDateTime(r.createdAt) },
          { label: "Type", value: (r) => r.type },
          { label: "Name", value: (r) => r.name },
          { label: "Phone", value: (r) => r.phone },
          { label: "Email", value: (r) => r.email },
          { label: "Company", value: (r) => r.company },
          { label: "Enquiry / Service", value: (r) => r.subject },
          { label: "Personnel", value: (r) => r.personnel },
          { label: "Location", value: (r) => r.location },
          { label: "Status", value: (r) => r.status },
          { label: "Message", value: (r) => r.message },
          { label: "Notes", value: (r) => r.notes },
        ],
        rows
      );
      showNotice("success", `Exported ${rows.length} enquir${rows.length > 1 ? "ies" : "y"}`);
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-green-950 mb-1">
            Enquiries
          </h1>
          <p className="text-gray-500 text-sm">
            Messages from the Contact and Security enquiry forms.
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

      <StatusTabs
        tabs={tabs}
        active={inbox.filters.status}
        onChange={(key) => inbox.setFilter("status", key)}
      />

      <div className="flex flex-col md:flex-row gap-3 my-5">
        <div className="relative flex-1 md:max-w-sm">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={inbox.searchInput}
            onChange={(e) => inbox.setSearchInput(e.target.value)}
            placeholder="Search name, phone, email, company..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all text-sm"
          />
        </div>
        <select
          value={inbox.filters.type}
          onChange={(e) => inbox.setFilter("type", e.target.value)}
          className={selectClass}
        >
          <option value="">All types</option>
          <option value="contact">Contact form</option>
          <option value="security">Security form</option>
        </select>
      </div>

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
                ? "No enquiries yet. They will appear here when someone fills a form."
                : "No enquiries match your filters."}
            </p>
          </div>
        ) : (
          <>
            <ul className={`divide-y divide-gray-100 transition-opacity ${inbox.loading ? "opacity-60" : ""}`}>
              {inbox.items.map((item) => {
                const isNew = item.status === "new";
                return (
                  <li key={item._id}>
                    <button
                      onClick={() => setSelected(item)}
                      className="w-full text-left px-4 sm:px-5 py-4 hover:bg-gray-50/70 transition-colors grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_auto] md:items-center"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-10 h-10 rounded-full bg-green-950 text-amber-400 flex items-center justify-center font-display text-lg shrink-0">
                          {item.name.charAt(0).toUpperCase()}
                          {isNew && (
                            <span className="absolute -right-0.5 -top-0.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className={`truncate ${isNew ? "font-semibold" : "font-medium"} text-green-950`}>
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-400 truncate">{item.phone}</p>
                        </div>
                      </div>

                      <div className="min-w-0 text-sm">
                        <p className="text-green-950 truncate">{item.subject}</p>
                        <p className="text-xs text-gray-400 truncate">
                          {item.message || item.company || "—"}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 md:justify-end">
                        <TypePill type={item.type} />
                        <span className="text-xs text-gray-400 whitespace-nowrap">
                          {timeAgo(item.createdAt)}
                        </span>
                        <StatusBadge status={item.status} />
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

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name || ""}
        subtitle={selected ? `Received ${formatDateTime(selected.createdAt)}` : ""}
        footer={
          selected && (
            <button
              onClick={() => setDeleteTarget(selected)}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              <Trash2 size={16} /> Delete enquiry
            </button>
          )
        }
      >
        {selected && (
          <>
            <ContactButtons
              phone={selected.phone}
              email={selected.email}
              message={`Hello ${selected.name}, this is Velnorix Manpower regarding your enquiry${
                selected.subject ? ` about ${selected.subject}` : ""
              }.`}
            />

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Status
              </p>
              <div className="grid grid-cols-3 gap-2">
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

            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                Details
              </p>
              <InfoRow icon={Tag} label="Form" value={selected.type === "security" ? "Security enquiry" : "Contact form"} />
              <InfoRow
                icon={Tag}
                label={selected.type === "security" ? "Service needed" : "Enquiry type"}
                value={selected.subject}
              />
              <InfoRow icon={Phone} label="Phone" value={selected.phone} href={`tel:${selected.phone}`} />
              <InfoRow icon={Mail} label="Email" value={selected.email} href={`mailto:${selected.email}`} />
              <InfoRow icon={Building2} label="Company" value={selected.company} />
              <InfoRow
                icon={Users}
                label="Personnel required"
                value={selected.personnel ? String(selected.personnel) : ""}
              />
              <InfoRow icon={MapPin} label="Location" value={selected.location} />
            </div>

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

      {deleteTarget && (
        <ConfirmModal
          title="Delete Enquiry?"
          message={`Delete the enquiry from "${deleteTarget.name}"? This cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default Enquiries;