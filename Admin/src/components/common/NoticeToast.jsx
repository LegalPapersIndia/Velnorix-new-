import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const NoticeToast = ({ notice }) => (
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
);

export default NoticeToast;