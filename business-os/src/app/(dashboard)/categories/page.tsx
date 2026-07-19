"use client";

import { useState } from "react";
import { Tag, Plus, Pencil, Trash2, Package } from "lucide-react";

const mockCategories = [
  { id: "1", name: "Food & Groceries", description: "Rice, flour, spices, oil", products: 45, parent: null, color: "#10b981" },
  { id: "2", name: "Beverages", description: "Soft drinks, juice, water", products: 18, parent: null, color: "#3b82f6" },
  { id: "3", name: "Personal Care", description: "Soap, shampoo, toothpaste", products: 32, parent: null, color: "#8b5cf6" },
  { id: "4", name: "Household Items", description: "Cleaning supplies, utensils", products: 27, parent: null, color: "#f59e0b" },
  { id: "5", name: "Snacks", description: "Chips, biscuits, chocolates", products: 41, parent: "1", color: "#ef4444" },
  { id: "6", name: "Dairy", description: "Milk, curd, paneer", products: 12, parent: "1", color: "#06b6d4" },
];

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "", description: "" });

  const filtered = mockCategories.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Categories</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">Organize your products into categories</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition shadow-md"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {/* Add Form */}
      {showAdd && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">New Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category Name *</label>
              <input
                value={newCategory.name}
                onChange={e => setNewCategory({ ...newCategory, name: e.target.value })}
                placeholder="e.g., Electronics"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
              <input
                value={newCategory.description}
                onChange={e => setNewCategory({ ...newCategory, description: e.target.value })}
                placeholder="Optional description"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 gradient-brand text-white text-sm font-medium rounded-xl hover:opacity-90 transition">
              Save Category
            </button>
            <button
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Categories", value: mockCategories.length, color: "text-indigo-600 dark:text-indigo-400" },
          { label: "Parent Categories", value: mockCategories.filter(c => !c.parent).length, color: "text-emerald-600 dark:text-emerald-400" },
          { label: "Sub-Categories", value: mockCategories.filter(c => c.parent).length, color: "text-violet-600 dark:text-violet-400" },
          { label: "Total Products", value: mockCategories.reduce((a, c) => a + c.products, 0), color: "text-amber-600 dark:text-amber-400" },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-xs">
        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search categories..."
          className="pl-9 pr-4 py-2.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
        />
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((category) => (
          <div
            key={category.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: category.color + "20" }}
              >
                <Tag className="w-5 h-5" style={{ color: category.color }} />
              </div>
              <div className="flex gap-1">
                <button className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <h3 className="text-slate-900 dark:text-white font-semibold">{category.name}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5 mb-3">{category.description}</p>
            <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 text-xs">
              <Package className="w-3.5 h-3.5" />
              <span>{category.products} products</span>
              {category.parent && (
                <span className="ml-2 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full">
                  Sub-category
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
