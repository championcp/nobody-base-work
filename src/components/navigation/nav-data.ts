import {
  BarChart3,
  Boxes,
  ClipboardList,
  Contact,
  Database,
  FileText,
  Home,
  Package,
} from "lucide-react";

export const adminNavItems = [
  { href: "/admin", label: "概览", icon: Home },
  { href: "/admin/requirements", label: "需求", icon: ClipboardList },
  { href: "/admin/openspec", label: "规格", icon: FileText },
  { href: "/admin/customers", label: "客户", icon: Contact },
  { href: "/admin/datasources", label: "数据源", icon: Database },
  { href: "/admin/dashboard", label: "看板", icon: BarChart3 },
  { href: "/admin/products", label: "产品", icon: Package },
  { href: "/admin/content", label: "内容", icon: Boxes },
] as const;
