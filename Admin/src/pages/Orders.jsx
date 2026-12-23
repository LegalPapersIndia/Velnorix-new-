import { useState } from "react";
import {
  Search,
  Download,
  Trash2,
  Loader2,
  ShoppingBag,
  AlertCircle,
  Phone,
  MapPin,
  UserRound,
  Hash,
} from "lucide-react";
import { getOrders, updateOrder, deleteOrder } from "../api/inboxApi";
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
import { formatDateTime, rupee, timeAgo } from "../utils/format";

const STATUSES = ["new", "confirmed", "delivered", "cancelled"];

const itemCount = (order) => order.items.reduce((sum, i) => sum + i.qty, 0);

const orderMessage = (o) =>
  [
    `Hello ${o.customerName}, this is Velnorix (Valley Dry Fruits). Regarding your order ${o.orderNumber}:`,
    "",
    ...o.items.map(
      (it, i) => `${i + 1}. ${it.name} (${it.weight}) x ${it.qty} = ${rupee(it.price * it.qty)}`
    ),
    "",
    `Total: ${rupee(o.total)}`,
  ].join("\n");

const Orders = () => {
  const inbox = useInbox(getOrders, "orders", { status: "" });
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

  const handleStatus = async (order, status) => {
    if (order.status === status) return;
    try {
      const { data } = await updateOrder(order._id, { status });
      applyUpdate(data.order);
      showNotice("success", `Order marked as ${status}`);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not update status");
    }
  };

  const handleSaveNotes = async (order, notes) => {
    try {
      const { data } = await updateOrder(order._id, { notes });
      inbox.patchItem(order._id, data.order);
      setSelected(data.order);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not save notes");
      throw err;
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteOrder(deleteTarget._id);
      inbox.removeItem(deleteTarget._id);
      setDeleteTarget(null);
      setSelected(null);
      inbox.refresh();
      refreshStats();
      showNotice("success", "Order deleted");
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Could not delete order");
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
        const { data } = await getOrders({
          page,
          limit: 100,
          status: inbox.filters.status || undefined,
          search: inbox.search || undefined,
        });
        rows.push(...data.orders);
        pages = data.pages;
        page += 1;
      } while (page <= pages && page <= 50);

      if (rows.length === 0) {
        showNotice("error", "Nothing to export");
        return;
      }

      downloadCsv(
        `orders-${new Date().toISOString().slice(0, 10)}.csv`,
        [
          { label: "Order no", value: (r) => r.orderNumber },
          { label: "Date", value: (r) => formatDateTime(r.createdAt) },
          { label: "Customer", value: (r) => r.customerName },
          { label: "Phone", value: (r) => r.phone },
          { label: "Address", value: (r) => r.address },
          {
            label: "Items",
            value: (r) =>
              r.items.map((i) => `${i.name} (${i.weight}) x${i.qty}`).join("; "),
          },
          { label: "Total (INR)", value: (r) => r.total },
          { label: "Status", value: (r) => r.status },
          { label: "Notes", value: (r) => r.notes },
        ],
        rows
      );
      showNotice("success", `Exported ${rows.length} order${rows.length > 1 ? "s" : ""}`);
    } catch (err) {
      showNotice("error", err.response?.data?.message || "Export failed");
    } finally {
      setExporting(false);
    }
  };

  const showSpinner = inbox.loading && inbox.items.length === 0;

  return (
    <div>
      <NoticeToast notice={notice} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-green-950 mb-1">
            Orders
          </h1>
          <p className="text-gray-500 text-sm">
            Valley Dry Fruits orders placed from the website cart.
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

      <div className="my-5 relative max-w-sm">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={inbox.searchInput}
          onChange={(e) => inbox.setSearchInput(e.target.value)}
          placeholder="Search order no, name, phone..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all text-sm"
        />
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
            <ShoppingBag size={34} className="text-gray-300 mb-3" />
            <p className="text-gray-400">
              {allCount === 0
                ? "No orders yet. They will appear here when customers order from the shop."
                : "No orders match your filters."}
            </p>
          </div>
        ) : (
          <>
            <ul className={`divide-y divide-gray-100 transition-opacity ${inbox.loading ? "opacity-60" : ""}`}>
              {inbox.items.map((order) => {
                const isNew = order.status === "new";
                const count = itemCount(order);
                return (
                  <li key={order._id}>
                    <button
                      onClick={() => setSelected(order)}
                      className="w-full text-left px-4 sm:px-5 py-4 hover:bg-gray-50/70 transition-colors grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] md:items-center"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-10 h-10 rounded-xl bg-green-950 text-amber-400 flex items-center justify-center shrink-0">
                          <ShoppingBag size={18} />
                          {isNew && (
                            <span className="absolute -right-0.5 -top-0.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className={`truncate ${isNew ? "font-semibold" : "font-medium"} text-green-950`}>
                            {order.customerName}
                          </p>
                          <p className="text-xs text-gray-400 font-mono truncate">
                            {order.orderNumber}
                          </p>
                        </div>
                      </div>

                      <div className="min-w-0 text-sm">
                        <p className="text-green-950 truncate">
                          {order.items[0]?.name}
                          {order.items.length > 1 && ` +${order.items.length - 1} more`}
                        </p>
                        <p className="text-xs text-gray-400">
                          {count} item{count > 1 ? "s" : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 md:justify-end">
                        <span className="font-display text-base text-green-950">
                          {rupee(order.total)}
                        </span>
                        <span className="text-xs text-gray-400 whitespace-nowrap">
                          {timeAgo(order.createdAt)}
                        </span>
                        <StatusBadge status={order.status} />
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
        title={selected?.orderNumber || ""}
        subtitle={selected ? `Placed ${formatDateTime(selected.createdAt)}` : ""}
        footer={
          selected && (
            <button
              onClick={() => setDeleteTarget(selected)}
              className="inline-flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              <Trash2 size={16} /> Delete order
            </button>
          )
        }
      >
        {selected && (
          <>
            <ContactButtons
              phone={selected.phone}
              email=""
              message={orderMessage(selected)}
            />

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

            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                Customer
              </p>
              <InfoRow icon={UserRound} label="Name" value={selected.customerName} />
              <InfoRow icon={Phone} label="Phone" value={selected.phone} href={`tel:${selected.phone}`} />
              <InfoRow icon={MapPin} label="Address" value={selected.address || "Not provided"} />
              <InfoRow icon={Hash} label="Order no" value={selected.orderNumber} />
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                Items
              </p>
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                <ul className="divide-y divide-gray-100">
                  {selected.items.map((it, i) => (
                    <li key={`${it.name}-${i}`} className="flex items-center justify-between gap-3 px-4 py-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-green-950 truncate">{it.name}</p>
                        <p className="text-xs text-gray-400">
                          {it.weight} &middot; {rupee(it.price)} &times; {it.qty}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-green-950 shrink-0">
                        {rupee(it.price * it.qty)}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between px-4 py-3 bg-green-950 text-white">
                  <span className="text-sm">Total</span>
                  <span className="font-display text-lg text-amber-400">
                    {rupee(selected.total)}
                  </span>
                </div>
              </div>
            </div>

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
          title="Delete Order?"
          message={`Delete order ${deleteTarget.orderNumber} from "${deleteTarget.customerName}"? This cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default Orders;