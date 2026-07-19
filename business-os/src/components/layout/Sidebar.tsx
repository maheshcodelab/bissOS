"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, ShoppingCart, Receipt, Users, Package, Tag,
  Truck, Building2, Wallet, BookOpen, BarChart3, UserCheck,
  Sparkles, Globe, Settings, ChevronLeft, Store, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const navGroups = [
  {
    label: null,
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Sales",
    items: [
      { label: "POS / Billing", href: "/pos", icon: ShoppingCart },
      { label: "Sales", href: "/sales", icon: Receipt },
      { label: "Customers", href: "/customers", icon: Users },
    ],
  },
  {
    label: "Inventory",
    items: [
      { label: "Products", href: "/inventory", icon: Package },
      { label: "Categories", href: "/categories", icon: Tag },
      { label: "Purchases", href: "/purchases", icon: Truck },
      { label: "Suppliers", href: "/suppliers", icon: Building2 },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Expenses", href: "/expenses", icon: Wallet },
      { label: "Accounting", href: "/accounting", icon: BookOpen },
      { label: "Reports", href: "/reports", icon: BarChart3 },
    ],
  },
  {
    label: "Business",
    items: [
      { label: "Employees", href: "/employees", icon: UserCheck },
      { label: "AI Assistant", href: "/ai", icon: Sparkles },
      { label: "Online Store", href: "/online-store", icon: Globe },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 70 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-full z-40 border-r border-white/10 flex flex-col overflow-hidden shadow-2xl"
      style={{
        background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%)",
      }}
    >
      {/* Header */}
      <div className="flex items-center h-16 px-4 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            }}
          >
            <Store className="w-5 h-5 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="min-w-0"
              >
                <p className="text-white font-bold text-base leading-tight truncate">
                  BusinessOS
                </p>
                <p className="text-slate-400 text-xs truncate">My Store</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto flex-shrink-0 w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 overflow-y-auto py-4 px-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {navGroups.map((group, gi) => (
          <div key={gi} className="mb-1">
            <AnimatePresence>
              {!collapsed && group.label && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-1 mt-3"
                >
                  {group.label}
                </motion.p>
              )}
            </AnimatePresence>

            {group.items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 transition-all duration-200 group relative",
                    active
                      ? "bg-indigo-600/30 text-white"
                      : "text-slate-400 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {/* Active indicator bar */}
                  {active && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-400 rounded-r-full" />
                  )}

                  {/* Icon */}
                  <item.icon
                    className={cn(
                      "w-5 h-5 flex-shrink-0 transition-colors duration-200",
                      active
                        ? "text-indigo-400"
                        : "text-slate-400 group-hover:text-white"
                    )}
                  />

                  {/* Label */}
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.15 }}
                        className={cn(
                          "text-sm font-medium truncate",
                          active ? "text-white" : ""
                        )}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Active glow ring */}
                  {active && (
                    <div className="absolute inset-0 rounded-xl ring-1 ring-indigo-500/30 pointer-events-none" />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer / User Info */}
      <div className="p-3 border-t border-white/10 flex-shrink-0">
        <div
          className={cn(
            "flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5",
            collapsed && "justify-center px-0"
          )}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            }}
          >
            O
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="min-w-0 flex-1"
              >
                <p className="text-white text-sm font-medium truncate">Owner</p>
                <p className="text-slate-500 text-xs truncate">
                  owner@store.com
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
