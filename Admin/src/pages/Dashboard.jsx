import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  Mail,
  ShoppingBag,
  Briefcase,
  Package,
  PackageX,
  ArrowRight,
  RefreshCw,
  Inbox,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useStats } from "../context/StatsContext";
import StatusBadge from "../components/common/StatusBadge";
import { rupee, timeAgo } from "../utils/format";

const RecentList = ({ title, icon: Icon, to, rows, emptyText }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
      <h3 className="flex items-center gap-2.5 font-display text-lg text-green-950">
        <span className="w-8 h-8 rounded-lg bg-green-950 flex items-center justify-center">
          <Icon size={15} className="text-amber-400" />
        </span>
        {title}
      </h3>
      <Link
        to={to}
        className="inline-flex items-center gap-1 text-sm font-medium text-green-800 hover:text-amber-600 transition-colors"
      >
        View all <ArrowRight size={14} />
      </Link>
    </div>

    {rows.length === 0 ? (
      <div className="flex-1 flex flex-col items-center justify-center py-10 text-center px-4">
        <Inbox size={26} className="text-gray-300 mb-2" />
        <p className="text-sm text-gray-400">{emptyText}</p>
      </div>
    ) : (
      <ul className="divide-y divide-gray-100">
        {rows.map((r) => (
          <li key={r.key}>
            <Link
              to={to}
              className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-gray-50/70 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-green-950 truncate">{r.title}</p>
                <p className="text-xs text-gray-400 truncate">
                  {r.sub} &middot; {timeAgo(r.time)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {r.extra && (
                  <span className="text-sm font-semibold text-green-950">{r.extra}</span>
                )}
                <StatusBadge status={r.status} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
);

const Dashboard = () => {
  const { admin } = useAuth();
  const { stats, recent, refresh } = useStats();

  if (!stats) {
    return (
      <div className="flex justify-center py-24">
        <div className="w-8 h-8 border-4 border-green-800 border-t-amber-400 rounded-full animate-spin" />
      </div>
    );
  }

  const primary = [
    {
      label: "New Applications",
      value: stats.applications.new,
      sub: `${stats.applications.total} total`,
      icon: FileText,
      to: "/applications",
    },
    {
      label: "New Enquiries",
      value: stats.enquiries.new,
      sub: `${stats.enquiries.total} total`,
      icon: Mail,
      to: "/enquiries",
    },
    {
      label: "New Orders",
      value: stats.orders.new,
      sub: `${stats.orders.total} total`,
      icon: ShoppingBag,
      to: "/orders",
    },
    {
      label: "Live Jobs",
      value: stats.jobs.live,
      sub: `${stats.jobs.total} total`,
      icon: Briefcase,
      to: "/jobs",
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-green-950 mb-1">
            Welcome back, {admin?.name}
          </h1>
          <p className="text-gray-500 text-sm">
            Here is what needs your attention today.
          </p>
        </div>
        <button
          onClick={refresh}
          className="inline-flex items-center justify-center gap-2 border border-gray-200 bg-white text-green-950 text-sm font-medium px-4 py-2.5 rounded-xl hover:border-amber-400 transition-colors shrink-0"
        >
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {/* Primary stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-4">
        {primary.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Link
              to={s.to}
              className="group block bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm hover:border-amber-400 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl bg-green-950 flex items-center justify-center">
                  <s.icon size={20} className="text-amber-400" />
                </div>
                <ArrowRight
                  size={16}
                  className="text-gray-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all"
                />
              </div>
              <p className="font-display text-3xl text-green-950 mt-4 leading-none">
                {s.value}
              </p>
              <p className="text-sm font-medium text-green-950 mt-2">{s.label}</p>
              <p className="text-xs text-gray-400">{s.sub}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Products summary */}
      <Link
        to="/products"
        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-green-950 to-green-800 rounded-2xl p-5 sm:p-6 mb-8 text-white hover:shadow-lg transition-shadow"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <Package size={22} className="text-amber-400" />
          </div>
          <div>
            <p className="font-display text-lg">Valley Dry Fruits catalogue</p>
            <p className="text-sm text-white/60">
              {stats.products.total} products &middot; {stats.products.active} visible on website
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          {stats.products.outOfStock > 0 && (
            <span className="inline-flex items-center gap-2 text-sm bg-red-500/20 text-red-200 px-3 py-1.5 rounded-full">
              <PackageX size={15} /> {stats.products.outOfStock} out of stock
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400">
            Manage <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </Link>

      {/* Recent activity */}
      <div className="grid xl:grid-cols-3 gap-4 sm:gap-6">
        <RecentList
          title="Latest Applications"
          icon={FileText}
          to="/applications"
          emptyText="No applications yet"
          rows={recent.applications.map((a) => ({
            key: a._id,
            title: a.name,
            sub: a.jobTitle || a.position || "General application",
            time: a.createdAt,
            status: a.status,
          }))}
        />
        <RecentList
          title="Latest Enquiries"
          icon={Mail}
          to="/enquiries"
          emptyText="No enquiries yet"
          rows={recent.enquiries.map((e) => ({
            key: e._id,
            title: e.name,
            sub: `${e.type === "security" ? "Security" : "Contact"} · ${e.subject}`,
            time: e.createdAt,
            status: e.status,
          }))}
        />
        <RecentList
          title="Latest Orders"
          icon={ShoppingBag}
          to="/orders"
          emptyText="No orders yet"
          rows={recent.orders.map((o) => ({
            key: o._id,
            title: o.customerName,
            sub: o.orderNumber,
            extra: rupee(o.total),
            time: o.createdAt,
            status: o.status,
          }))}
        />
      </div>
    </div>
  );
};

export default Dashboard;