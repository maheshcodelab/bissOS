"use client";

import { useState } from "react";
import {
  Globe,
  Share2,
  QrCode,
  ShoppingCart,
  CheckCircle,
  Clock,
  ArrowRight,
  Sparkles,
  Link as LinkIcon,
  ToggleLeft,
  ToggleRight,
  Eye,
} from "lucide-react";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/utils";

const mockOrders = [
  { id: "o1", orderId: "ORD-9021", customer: "Aarti Mehra", phone: "9812345678", date: "Today, 02:40 PM", amount: 1550, status: "PENDING" },
  { id: "o2", orderId: "ORD-9018", customer: "Vijay Rawat", phone: "9876123456", date: "Today, 11:15 AM", amount: 480, status: "DELIVERED" },
  { id: "o3", orderId: "ORD-9015", customer: "Deepak Joshi", phone: "8877665544", date: "Yesterday", amount: 1290, status: "DELIVERED" },
  { id: "o4", orderId: "ORD-9010", customer: "Suman Goel", phone: "7766554433", date: "24 Jun 2026", amount: 840, status: "CANCELLED" },
];

export default function OnlineStorePage() {
  const [storeActive, setStoreActive] = useState(true);
  const storeUrl = "https://mykirana.businessos.store";

  const stats = {
    totalOrders: mockOrders.length,
    activeProducts: 45,
    pendingOrders: mockOrders.filter((o) => o.status === "PENDING").length,
    monthlySales: 18500,
  };

  const copyStoreLink = () => {
    navigator.clipboard.writeText(storeUrl);
    toast.success("Store link copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Online E-Commerce Store</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Publish your digital product catalog to WhatsApp and web</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStoreActive(!storeActive)}
            className={`p-1.5 rounded-lg border transition flex items-center gap-2 text-xs font-bold ${
              storeActive
                ? "text-emerald-500 border-emerald-250 bg-emerald-50/20"
                : "text-slate-400 border-slate-200"
            }`}
          >
            {storeActive ? (
              <>
                <ToggleRight className="w-6 h-6" /> Store Online
              </>
            ) : (
              <>
                <ToggleLeft className="w-6 h-6" /> Store Offline
              </>
            )}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Web Orders", value: stats.totalOrders, icon: ShoppingCart, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
          { label: "Pending Shipments", value: stats.pendingOrders, icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950/20" },
          { label: "Active Online Catalog Items", value: stats.activeProducts, icon: Globe, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
          { label: "Monthly Web Sales", value: formatCurrency(stats.monthlySales), icon: Sparkles, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-950/20" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</h3>
            </div>
            <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Sharing controls card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Share Storefront</h3>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-28 h-28 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center relative">
            <QrCode className="w-20 h-20 text-slate-600 dark:text-slate-300 stroke-[1.5]" />
          </div>
          <div className="flex-1 space-y-4 w-full">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">Public storefront URL</span>
              <div className="flex gap-2 mt-1.5 w-full">
                <input
                  readOnly
                  value={storeUrl}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
                />
                <button
                  onClick={copyStoreLink}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-sm"
                >
                  <Share2 className="w-4 h-4" /> Copy Link
                </button>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => toast.success("Opening live store catalog...")}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border border-slate-200 dark:border-slate-700"
              >
                <Eye className="w-4 h-4" /> View Storefront
              </button>
              <button
                onClick={() => toast.success("Opening printing label settings...")}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1.5 transition border border-slate-200 dark:border-slate-700"
              >
                <QrCode className="w-4 h-4" /> Download QR Code Poster
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Recent Online Web Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 bg-slate-50 dark:bg-slate-800/40 text-xs font-bold uppercase">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Order Value</th>
                <th className="px-6 py-4">Delivery Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {mockOrders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition">
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{o.orderId}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 dark:text-white">{o.customer}</div>
                    <div className="text-xs text-slate-400">{o.phone}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{o.date}</td>
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{formatCurrency(o.amount)}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        o.status === "DELIVERED"
                          ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                          : o.status === "PENDING"
                          ? "bg-amber-50 dark:bg-amber-950/30 text-amber-600"
                          : "bg-red-50 dark:bg-red-950/30 text-red-600"
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {o.status === "PENDING" ? (
                      <button
                        onClick={() => {
                          toast.success("Order approved and dispatched!");
                          o.status = "DELIVERED";
                        }}
                        className="px-3 py-1.5 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 transition"
                      >
                        Approve & Ship
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 font-semibold">Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
