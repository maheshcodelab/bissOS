"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Package,
  AlertTriangle,
  XCircle,
  IndianRupee,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  TrendingUp,
  ArrowUpDown,
  Download,
  Upload,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  brand: string;
  stock: number;
  minStock: number;
  price: number;
  mrp: number;
  gst: number;
  unit: string;
  color: string; // for avatar placeholder
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Tata Salt",
    sku: "SALT-TATA-1KG",
    category: "Grocery",
    brand: "Tata",
    stock: 120,
    minStock: 20,
    price: 24,
    mrp: 26,
    gst: 0,
    unit: "kg",
    color: "#6366f1",
  },
  {
    id: "2",
    name: "Surf Excel Matic",
    sku: "SURF-EXCEL-1KG",
    category: "Household",
    brand: "HUL",
    stock: 8,
    minStock: 10,
    price: 195,
    mrp: 210,
    gst: 18,
    unit: "kg",
    color: "#0ea5e9",
  },
  {
    id: "3",
    name: "Amul Butter (500g)",
    sku: "AMUL-BTR-500",
    category: "Dairy",
    brand: "Amul",
    stock: 0,
    minStock: 5,
    price: 240,
    mrp: 255,
    gst: 5,
    unit: "pcs",
    color: "#f59e0b",
  },
  {
    id: "4",
    name: "Fortune Refined Oil (1L)",
    sku: "FORT-OIL-1L",
    category: "Grocery",
    brand: "Fortune",
    stock: 45,
    minStock: 15,
    price: 135,
    mrp: 145,
    gst: 5,
    unit: "ltr",
    color: "#10b981",
  },
  {
    id: "5",
    name: "Parle-G Biscuits (800g)",
    sku: "PARL-G-800",
    category: "Snacks",
    brand: "Parle",
    stock: 3,
    minStock: 10,
    price: 88,
    mrp: 95,
    gst: 12,
    unit: "pcs",
    color: "#8b5cf6",
  },
  {
    id: "6",
    name: "Colgate MaxFresh (150g)",
    sku: "COLG-MF-150",
    category: "Personal Care",
    brand: "Colgate",
    stock: 32,
    minStock: 12,
    price: 87,
    mrp: 99,
    gst: 18,
    unit: "pcs",
    color: "#ef4444",
  },
  {
    id: "7",
    name: "Basmati Rice Premium (5kg)",
    sku: "RICE-BAS-5KG",
    category: "Grocery",
    brand: "India Gate",
    stock: 0,
    minStock: 10,
    price: 560,
    mrp: 610,
    gst: 0,
    unit: "kg",
    color: "#f97316",
  },
  {
    id: "8",
    name: "Nescafe Classic (50g)",
    sku: "NESC-CLS-50",
    category: "Beverages",
    brand: "Nestle",
    stock: 18,
    minStock: 8,
    price: 215,
    mrp: 230,
    gst: 12,
    unit: "pcs",
    color: "#14b8a6",
  },
];

const CATEGORIES = ["All Categories", "Grocery", "Dairy", "Household", "Snacks", "Personal Care", "Beverages"];
const BRANDS = ["All Brands", "Tata", "HUL", "Amul", "Fortune", "Parle", "Colgate", "India Gate", "Nestle"];
const STOCK_STATUSES = ["All Status", "In Stock", "Low Stock", "Out of Stock"];

const ITEMS_PER_PAGE = 6;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getStockStatus(product: Product): StockStatus {
  if (product.stock === 0) return "out-of-stock";
  if (product.stock <= product.minStock) return "low-stock";
  return "in-stock";
}

function StockBadge({ product }: { product: Product }) {
  const status = getStockStatus(product);
  const configs = {
    "in-stock": {
      label: `${product.stock} ${product.unit}`,
      bg: "bg-emerald-50 dark:bg-emerald-950/40",
      text: "text-emerald-700 dark:text-emerald-400",
      dot: "bg-emerald-500",
      ring: "ring-emerald-200 dark:ring-emerald-800",
    },
    "low-stock": {
      label: `${product.stock} ${product.unit}`,
      bg: "bg-amber-50 dark:bg-amber-950/40",
      text: "text-amber-700 dark:text-amber-400",
      dot: "bg-amber-500",
      ring: "ring-amber-200 dark:ring-amber-800",
    },
    "out-of-stock": {
      label: "Out of Stock",
      bg: "bg-red-50 dark:bg-red-950/40",
      text: "text-red-700 dark:text-red-400",
      dot: "bg-red-500",
      ring: "ring-red-200 dark:ring-red-800",
    },
  };
  const cfg = configs[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ${cfg.bg} ${cfg.text} ${cfg.ring}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} animate-pulse`} />
      {cfg.label}
    </span>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  title,
  value,
  sub,
  icon: Icon,
  gradient,
}: {
  title: string;
  value: string | number;
  sub: string;
  icon: React.ElementType;
  gradient: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 ${gradient} shadow-lg`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-white/70 mb-1">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          <p className="text-xs text-white/60 mt-1">{sub}</p>
        </div>
        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-white/5 pointer-events-none" />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [brandFilter, setBrandFilter] = useState("All Brands");
  const [stockFilter, setStockFilter] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<keyof Product | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = MOCK_PRODUCTS.length;
    const lowStock = MOCK_PRODUCTS.filter((p) => getStockStatus(p) === "low-stock").length;
    const outOfStock = MOCK_PRODUCTS.filter((p) => getStockStatus(p) === "out-of-stock").length;
    const totalValue = MOCK_PRODUCTS.reduce((sum, p) => sum + p.stock * p.price, 0);
    return { total, lowStock, outOfStock, totalValue };
  }, []);

  const filtered = useMemo(() => {
    let data = [...MOCK_PRODUCTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (categoryFilter !== "All Categories") {
      data = data.filter((p) => p.category === categoryFilter);
    }
    if (brandFilter !== "All Brands") {
      data = data.filter((p) => p.brand === brandFilter);
    }
    if (stockFilter !== "All Status") {
      const map: Record<string, StockStatus> = {
        "In Stock": "in-stock",
        "Low Stock": "low-stock",
        "Out of Stock": "out-of-stock",
      };
      data = data.filter((p) => getStockStatus(p) === map[stockFilter]);
    }
    if (sortField) {
      data.sort((a, b) => {
        const av = a[sortField];
        const bv = b[sortField];
        if (typeof av === "number" && typeof bv === "number") {
          return sortDir === "asc" ? av - bv : bv - av;
        }
        return sortDir === "asc"
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av));
      });
    }
    return data;
  }, [search, categoryFilter, brandFilter, stockFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleSort = (field: keyof Product) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setCurrentPage(1);
  };

  const hasActiveFilters =
    search || categoryFilter !== "All Categories" || brandFilter !== "All Brands" || stockFilter !== "All Status";

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Products &amp; Inventory
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your product catalogue, stock levels, and pricing.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link
            href="/inventory/new"
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
          >
            <Plus className="w-4 h-4" />
            Add Product
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Products"
          value={stats.total}
          sub="Active catalogue items"
          icon={Package}
          gradient="bg-gradient-to-br from-indigo-500 to-violet-600"
        />
        <StatCard
          title="Low Stock"
          value={stats.lowStock}
          sub="Need reordering soon"
          icon={AlertTriangle}
          gradient="bg-gradient-to-br from-amber-500 to-orange-500"
        />
        <StatCard
          title="Out of Stock"
          value={stats.outOfStock}
          sub="Unavailable items"
          icon={XCircle}
          gradient="bg-gradient-to-br from-rose-500 to-red-600"
        />
        <StatCard
          title="Total Value"
          value={`\u20b9${stats.totalValue.toLocaleString("en-IN")}`}
          sub="At selling price"
          icon={TrendingUp}
          gradient="bg-gradient-to-br from-emerald-500 to-teal-600"
        />
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, SKU, brand..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Filter className="w-4 h-4" />
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 hidden sm:block">Filter:</span>
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 cursor-pointer"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={brandFilter}
              onChange={(e) => { setBrandFilter(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 cursor-pointer"
            >
              {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select
              value={stockFilter}
              onChange={(e) => { setStockFilter(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 cursor-pointer"
            >
              {STOCK_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {hasActiveFilters && (
              <button
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("All Categories");
                  setBrandFilter("All Brands");
                  setStockFilter("All Status");
                  setCurrentPage(1);
                }}
                className="px-3 py-2.5 rounded-xl text-sm text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/60 transition-colors font-medium"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing{" "}
            <strong className="text-slate-700 dark:text-slate-300">
              {filtered.length === 0 ? 0 : Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filtered.length)}&ndash;
              {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}
            </strong>{" "}
            of <strong className="text-slate-700 dark:text-slate-300">{filtered.length}</strong> products
          </span>
          <span className="hidden sm:block">Page {currentPage} of {totalPages}</span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                {[
                  { label: "Product", field: "name" as keyof Product },
                  { label: "Category", field: "category" as keyof Product },
                  { label: "Brand", field: "brand" as keyof Product },
                  { label: "Stock", field: "stock" as keyof Product },
                  { label: "Price", field: "price" as keyof Product },
                ].map(({ label, field }) => (
                  <th
                    key={field}
                    className="text-left px-5 py-3.5 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider"
                  >
                    <button
                      className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors"
                      onClick={() => handleSort(field)}
                    >
                      {label}
                      <ArrowUpDown className={`w-3 h-3 ${sortField === field ? "text-indigo-500" : ""}`} />
                    </button>
                  </th>
                ))}
                <th className="text-left px-4 py-3.5 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                  GST %
                </th>
                <th className="text-right px-5 py-3.5 font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16">
                    <Package className="w-10 h-10 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
                    <p className="font-medium text-slate-500 dark:text-slate-400">No products found</p>
                    <p className="text-xs mt-1 text-slate-400 dark:text-slate-500">
                      Try adjusting your filters or search term.
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((product) => (
                  <TableRow
                    key={product.id}
                    product={product}
                    deleteConfirm={deleteConfirm}
                    setDeleteConfirm={setDeleteConfirm}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} total
          </p>
          <div className="flex items-center gap-1 mx-auto sm:mx-0">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                  currentPage === page
                    ? "text-white shadow-md shadow-indigo-500/30"
                    : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
                }`}
                style={
                  currentPage === page
                    ? { background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }
                    : {}
                }
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-xs text-slate-400">
            <span>{ITEMS_PER_PAGE} per page</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Table Row ────────────────────────────────────────────────────────────────

function TableRow({
  product,
  deleteConfirm,
  setDeleteConfirm,
}: {
  product: Product;
  deleteConfirm: string | null;
  setDeleteConfirm: (id: string | null) => void;
}) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <tr className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors duration-150">
      {/* Product */}
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-sm"
            style={{ background: product.color }}
          >
            {product.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[180px]">
              {product.name}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-0.5">
              {product.sku}
            </p>
          </div>
        </div>
      </td>

      {/* Category */}
      <td className="px-5 py-4">
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium">
          {product.category}
        </span>
      </td>

      {/* Brand */}
      <td className="px-5 py-4">
        <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">{product.brand}</span>
      </td>

      {/* Stock */}
      <td className="px-5 py-4">
        <StockBadge product={product} />
      </td>

      {/* Price */}
      <td className="px-5 py-4">
        <div>
          <div className="flex items-center gap-0.5 font-bold text-slate-800 dark:text-slate-100">
            <IndianRupee className="w-3.5 h-3.5" />
            <span>{product.price.toLocaleString("en-IN")}</span>
          </div>
          <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 line-through">
            MRP &nbsp;&#x20b9;{product.mrp}
          </div>
        </div>
      </td>

      {/* GST */}
      <td className="px-4 py-4">
        <span
          className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold ${
            product.gst === 0
              ? "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              : "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 ring-1 ring-blue-200 dark:ring-blue-800"
          }`}
        >
          {product.gst}%
        </span>
      </td>

      {/* Actions */}
      <td className="px-5 py-4">
        {deleteConfirm === product.id ? (
          <div className="flex items-center gap-2 justify-end">
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">Delete?</span>
            <button
              onClick={() => setDeleteConfirm(null)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => setDeleteConfirm(null)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-500 hover:bg-red-600 text-white transition-colors"
            >
              Delete
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <Link
              href={`/inventory/${product.id}/edit`}
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
              title="Edit"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setDeleteConfirm(product.id)}
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50 dark:bg-red-950/40 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/60 transition-colors"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowMenu((v) => !v)}
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="More"
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>
              {showMenu && (
                <div className="absolute right-0 top-full mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-20 py-1">
                  {["View Details", "Duplicate Product", "Adjust Stock", "View History"].map((action) => (
                    <button
                      key={action}
                      onClick={() => setShowMenu(false)}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </td>
    </tr>
  );
}
