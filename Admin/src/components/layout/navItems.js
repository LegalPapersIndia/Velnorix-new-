import {
  LayoutDashboard,
  Package,
  Briefcase,
  FileText,
  Mail,
  ShoppingBag,
  Settings,
} from "lucide-react";

// badge: stats ki wo key jiske "new" count sidebar mein dikhana hai
export const navItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Jobs", path: "/jobs", icon: Briefcase },
  { name: "Applications", path: "/applications", icon: FileText, badge: "applications" },
  { name: "Enquiries", path: "/enquiries", icon: Mail, badge: "enquiries" },
  { name: "Orders", path: "/orders", icon: ShoppingBag, badge: "orders" },
  { name: "Profile Settings", path: "/profile", icon: Settings },
];