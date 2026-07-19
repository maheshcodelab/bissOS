"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  RefreshCw,
  Info,
  DollarSign,
  Boxes,
  FileText,
  Sparkles,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

// ─── Zod Schema ───────────────────────────────────────────────────────────────

const productSchema = z.object({
  // Basic Info
  name: z.string().min(2, "Product name must be at least 2 characters"),
  sku: z.string().min(3, "SKU must be at least 3 characters").regex(/^[A-Z0-9-_]+$/, "SKU must be uppercase alphanumeric (A-Z, 0-9, -, _)"),
  barcode: z.string().optional(),
  category: z.string().min(1, "Please select a category"),
  brand: z.string().optional(),
  unit: z.string().min(1, "Please select a unit"),

  // Pricing
  purchasePrice: z.string().refine((v) => !isNaN(Number(v)) && Number(v) >= 0, "Must be a valid price"),
  sellingPrice: z.string().refine((v) => !isNaN(Number(v)) && Number(v) > 0, "Selling price must be greater than 0"),
  mrp: z.string().refine((v) => !isNaN(Number(v)) && Number(v) > 0, "MRP must be greater than 0"),
  wholesalePrice: z.string().optional(),
  gstRate: z.string().min(1, "Please select a GST rate"),

  // Stock
  currentStock: z.string().refine((v) => !isNaN(Number(v)) && Number(v) >= 0, "Must be a valid stock number"),
  minStock: z.string().refine((v) => !isNaN(Number(v)) && Number(v) >= 0, "Must be a valid number"),
  maxStock: z.string().optional(),

  // Details
  hsnCode: z.string().optional(),
  description: z.string().optional(),
  tags: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

// ─── Constants ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  "Grocery", "Dairy", "Household", "Snacks", "Beverages",
  "Personal Care", "Baby Products", "Stationery", "Electronics", "Clothing", "Other",
];

const BRANDS = [
  "Tata", "Amul", "HUL", "ITC", "Nestlé", "Parle", "Britannia",
  "Fortune", "Dabur", "Colgate", "P&G", "Marico", "Local / Unbranded",
];

const UNITS = [
  { value: "pcs", label: "Pieces (pcs)" },
  { value: "kg", label: "Kilogram (kg)" },
  { value: "g", label: "Gram (g)" },
  { value: "ltr", label: "Litre (ltr)" },
  { value: "ml", label: "Millilitre (ml)" },
  { value: "box", label: "Box" },
  { value: "pack", label: "Pack" },
  { value: "dozen", label: "Dozen" },
  { value: "pair", label: "Pair" },
  { value: "set", label: "Set" },
];

const GST_RATES = [
  { value: "0", label: "0% (Exempted)" },
  { value: "5", label: "5%" },
  { value: "12", label: "12%" },
  { value: "18", label: "18%" },
  { value: "28", label: "28%" },
];

// ─── Helper Components ────────────────────────────────────────────────────────

function SectionHeader({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}

function FormField({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="text-rose-500 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-xs text-rose-500">
          <AlertCircle className="w-3 h-3 flex-shrink-0" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-xs text-slate-400 dark:text-slate-500">{hint}</p>
      )}
    </div>
  );
}

const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed";

const inputErrorClass =
  "w-full px-3.5 py-2.5 rounded-xl text-sm border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-500 transition-all";

const selectClass =
  "w-full px-3.5 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 cursor-pointer transition-all";

// ─── Generate SKU ─────────────────────────────────────────────────────────────

function generateSKU(name: string, category: string, brand: string): string {
  const nameCode = name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .map((w) => w.substring(0, 4).toUpperCase())
    .join("-")
    .substring(0, 12);
  const catCode = category ? category.substring(0, 3).toUpperCase() : "GEN";
  const rand = Math.floor(Math.random() * 900 + 100).toString();
  return `${catCode}-${nameCode}-${rand}`.replace(/--/g, "-");
}

// ─── Main Form Page ───────────────────────────────────────────────────────────

export default function AddProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("basic");

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    watch,
    setValue,
    getValues,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      sku: "",
      barcode: "",
      category: "",
      brand: "",
      unit: "pcs",
      purchasePrice: "",
      sellingPrice: "",
      mrp: "",
      wholesalePrice: "",
      gstRate: "18",
      currentStock: "0",
      minStock: "10",
      maxStock: "",
      hsnCode: "",
      description: "",
      tags: "",
    },
  });

  const watchedName = watch("name");
  const watchedCategory = watch("category");
  const watchedBrand = watch("brand");

  const handleGenerateSKU = useCallback(() => {
    const name = getValues("name");
    const category = getValues("category");
    const brand = getValues("brand") || "";
    if (!name) return;
    const sku = generateSKU(name, category, brand);
    setValue("sku", sku, { shouldValidate: true, shouldDirty: true });
  }, [getValues, setValue]);

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((res) => setTimeout(res, 1200));
    console.log("Product data:", data);
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      router.push("/inventory");
    }, 1500);
  };

  const sections = [
    { id: "basic", label: "Basic Info" },
    { id: "pricing", label: "Pricing" },
    { id: "stock", label: "Stock" },
    { id: "details", label: "Details" },
  ];

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-fade-up">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Product Added!</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Redirecting to inventory...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/inventory"
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Add New Product</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Fill in the details below to add a product to your catalogue.
            </p>
          </div>
        </div>
        {/* Section Quick-Nav */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
          {sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveSection(s.id);
                document.getElementById(`section-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeSection === s.id
                  ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {i + 1}. {s.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* ── SECTION 1: Basic Info ────────────────────────────────────── */}
        <div
          id="section-basic"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6"
          onFocus={() => setActiveSection("basic")}
        >
          <SectionHeader
            icon={Info}
            title="Basic Information"
            description="Product name, SKU, and classification details"
            color="bg-gradient-to-br from-indigo-500 to-violet-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div className="md:col-span-2">
              <FormField label="Product Name" required error={errors.name?.message}>
                <input
                  {...register("name")}
                  placeholder="e.g. Tata Salt 1kg"
                  className={errors.name ? inputErrorClass : inputClass}
                />
              </FormField>
            </div>

            {/* SKU */}
            <FormField
              label="SKU / Product Code"
              required
              error={errors.sku?.message}
              hint="Unique identifier for this product"
            >
              <div className="flex gap-2">
                <input
                  {...register("sku")}
                  placeholder="e.g. SALT-TATA-1KG"
                  className={`flex-1 ${errors.sku ? inputErrorClass : inputClass}`}
                />
                <button
                  type="button"
                  onClick={handleGenerateSKU}
                  disabled={!watchedName}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-medium border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
                  title="Auto-generate SKU from product name"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="hidden sm:block">Generate</span>
                </button>
              </div>
            </FormField>

            {/* Barcode */}
            <FormField label="Barcode / EAN" hint="Optional — scan or enter manually">
              <input
                {...register("barcode")}
                placeholder="e.g. 8901234567890"
                className={inputClass}
              />
            </FormField>

            {/* Category */}
            <FormField label="Category" required error={errors.category?.message}>
              <select {...register("category")} className={errors.category ? `${selectClass} border-rose-300 dark:border-rose-800` : selectClass}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </FormField>

            {/* Brand */}
            <FormField label="Brand" hint="Optional">
              <select {...register("brand")} className={selectClass}>
                <option value="">Select a brand</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </FormField>

            {/* Unit */}
            <FormField label="Unit of Measure" required error={errors.unit?.message}>
              <select {...register("unit")} className={errors.unit ? `${selectClass} border-rose-300` : selectClass}>
                <option value="">Select unit</option>
                {UNITS.map((u) => (
                  <option key={u.value} value={u.value}>{u.label}</option>
                ))}
              </select>
            </FormField>
          </div>
        </div>

        {/* ── SECTION 2: Pricing ──────────────────────────────────────── */}
        <div
          id="section-pricing"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6"
          onFocus={() => setActiveSection("pricing")}
        >
          <SectionHeader
            icon={DollarSign}
            title="Pricing"
            description="Set purchase cost, selling price, MRP, and applicable taxes"
            color="bg-gradient-to-br from-emerald-500 to-teal-600"
          />

          {/* Margin Preview */}
          {watch("purchasePrice") && watch("sellingPrice") && (
            <div className="mb-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center justify-between flex-wrap gap-3">
                {(() => {
                  const cost = Number(watch("purchasePrice") || 0);
                  const sell = Number(watch("sellingPrice") || 0);
                  const margin = cost > 0 ? ((sell - cost) / cost * 100).toFixed(1) : "—";
                  const profit = (sell - cost).toFixed(2);
                  return (
                    <>
                      <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
                        <span className="font-medium">Margin Preview:</span>
                        <span className="font-bold text-base">
                          {margin !== "—" ? `${margin}%` : "—"}
                        </span>
                        <span className="text-emerald-600/70 dark:text-emerald-500/70">
                          (&#x20b9;{profit} profit per unit)
                        </span>
                      </div>
                      <div className="flex gap-4 text-xs text-emerald-600/80 dark:text-emerald-400/80">
                        <span>Buy: &#x20b9;{watch("purchasePrice")}</span>
                        <ChevronRight className="w-3 h-3" />
                        <span>Sell: &#x20b9;{watch("sellingPrice")}</span>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {/* Purchase Price */}
            <FormField label="Purchase Price (&#x20b9;)" required error={errors.purchasePrice?.message} hint="Your cost from supplier">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">&#x20b9;</span>
                <input
                  {...register("purchasePrice")}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  className={`${errors.purchasePrice ? inputErrorClass : inputClass} pl-7`}
                />
              </div>
            </FormField>

            {/* Selling Price */}
            <FormField label="Selling Price (&#x20b9;)" required error={errors.sellingPrice?.message} hint="Price you sell to customers">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">&#x20b9;</span>
                <input
                  {...register("sellingPrice")}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  className={`${errors.sellingPrice ? inputErrorClass : inputClass} pl-7`}
                />
              </div>
            </FormField>

            {/* MRP */}
            <FormField label="MRP (&#x20b9;)" required error={errors.mrp?.message} hint="Maximum Retail Price printed on pack">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">&#x20b9;</span>
                <input
                  {...register("mrp")}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  className={`${errors.mrp ? inputErrorClass : inputClass} pl-7`}
                />
              </div>
            </FormField>

            {/* Wholesale Price */}
            <FormField label="Wholesale Price (&#x20b9;)" hint="Optional — for bulk / B2B orders">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">&#x20b9;</span>
                <input
                  {...register("wholesalePrice")}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  className={`${inputClass} pl-7`}
                />
              </div>
            </FormField>

            {/* GST Rate */}
            <FormField label="GST Rate" required error={errors.gstRate?.message} hint="Applicable GST slab">
              <select {...register("gstRate")} className={errors.gstRate ? `${selectClass} border-rose-300` : selectClass}>
                <option value="">Select GST rate</option>
                {GST_RATES.map((g) => (
                  <option key={g.value} value={g.value}>{g.label}</option>
                ))}
              </select>
            </FormField>

            {/* GST Breakdown Preview */}
            {watch("sellingPrice") && watch("gstRate") && Number(watch("gstRate")) > 0 && (
              <div className="flex flex-col justify-center p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">GST Breakdown</p>
                {(() => {
                  const price = Number(watch("sellingPrice") || 0);
                  const gstPct = Number(watch("gstRate") || 0);
                  const gstAmt = (price * gstPct) / (100 + gstPct);
                  const baseAmt = price - gstAmt;
                  return (
                    <div className="space-y-0.5 text-xs text-blue-700 dark:text-blue-300">
                      <div className="flex justify-between">
                        <span>Base:</span>
                        <span className="font-medium">&#x20b9;{baseAmt.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST ({gstPct}%):</span>
                        <span className="font-medium">&#x20b9;{gstAmt.toFixed(2)}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>

        {/* ── SECTION 3: Stock ─────────────────────────────────────────── */}
        <div
          id="section-stock"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6"
          onFocus={() => setActiveSection("stock")}
        >
          <SectionHeader
            icon={Boxes}
            title="Stock Management"
            description="Set opening stock quantity and stock alert thresholds"
            color="bg-gradient-to-br from-amber-500 to-orange-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Current Stock */}
            <FormField label="Opening Stock" required error={errors.currentStock?.message} hint="Current quantity on hand">
              <input
                {...register("currentStock")}
                type="number"
                min="0"
                step="1"
                placeholder="0"
                className={errors.currentStock ? inputErrorClass : inputClass}
              />
            </FormField>

            {/* Min Stock */}
            <FormField label="Min Stock (Reorder Point)" required error={errors.minStock?.message} hint="Alert when stock falls below this">
              <input
                {...register("minStock")}
                type="number"
                min="0"
                step="1"
                placeholder="10"
                className={errors.minStock ? inputErrorClass : inputClass}
              />
            </FormField>

            {/* Max Stock */}
            <FormField label="Max Stock" hint="Optional — maximum capacity / desired stock">
              <input
                {...register("maxStock")}
                type="number"
                min="0"
                step="1"
                placeholder="500"
                className={inputClass}
              />
            </FormField>
          </div>

          {/* Stock Status Preview */}
          {watch("currentStock") && watch("minStock") && (
            <div className="mt-4">
              {(() => {
                const curr = Number(watch("currentStock"));
                const min = Number(watch("minStock"));
                const max = watch("maxStock") ? Number(watch("maxStock")) : null;
                let status = { label: "In Stock", bg: "bg-emerald-50 dark:bg-emerald-950/30", text: "text-emerald-700 dark:text-emerald-400", border: "border-emerald-200 dark:border-emerald-800", dot: "bg-emerald-500" };
                if (curr === 0) status = { label: "Out of Stock", bg: "bg-red-50 dark:bg-red-950/30", text: "text-red-700 dark:text-red-400", border: "border-red-200 dark:border-red-800", dot: "bg-red-500" };
                else if (curr <= min) status = { label: "Low Stock — Reorder needed", bg: "bg-amber-50 dark:bg-amber-950/30", text: "text-amber-700 dark:text-amber-400", border: "border-amber-200 dark:border-amber-800", dot: "bg-amber-500" };
                return (
                  <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border ${status.bg} ${status.text} ${status.border}`}>
                    <span className={`w-2 h-2 rounded-full animate-pulse ${status.dot}`} />
                    Stock Status Preview: <strong>{status.label}</strong>
                    {max && curr > 0 && (
                      <span className="ml-2 opacity-70">({Math.round((curr / max) * 100)}% capacity)</span>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* ── SECTION 4: Details ───────────────────────────────────────── */}
        <div
          id="section-details"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6"
          onFocus={() => setActiveSection("details")}
        >
          <SectionHeader
            icon={FileText}
            title="Additional Details"
            description="HSN code, description, and tags for better searchability"
            color="bg-gradient-to-br from-rose-500 to-pink-600"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* HSN Code */}
            <FormField label="HSN Code" hint="Harmonized System Nomenclature — required for GST filing">
              <input
                {...register("hsnCode")}
                placeholder="e.g. 2501 (for salt)"
                className={inputClass}
              />
            </FormField>

            {/* Tags */}
            <FormField label="Tags" hint="Comma-separated tags for search (e.g. daily, essential, offer)">
              <input
                {...register("tags")}
                placeholder="e.g. kirana, daily-use, offer"
                className={inputClass}
              />
            </FormField>

            {/* Description */}
            <div className="md:col-span-2">
              <FormField label="Product Description" hint="Optional — any additional notes or product details">
                <textarea
                  {...register("description")}
                  rows={4}
                  placeholder="Enter a short product description, ingredients, or storage instructions..."
                  className={`${inputClass} resize-none`}
                />
              </FormField>
            </div>
          </div>
        </div>

        {/* ── Form Actions ─────────────────────────────────────────────── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center sm:text-left">
              {isDirty
                ? "You have unsaved changes."
                : "All fields marked with * are required."}
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link
                href="/inventory"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="button"
                onClick={() => {
                  // Reset to defaults
                }}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Reset
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Product
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
