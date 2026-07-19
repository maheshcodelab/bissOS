"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Plus,
  Minus,
  Trash2,
  Percent,
  CreditCard,
  Smartphone,
  Coins,
  Receipt,
  Keyboard,
  Printer,
  Share2,
  X,
  Sparkles,
} from "lucide-react";
import { formatCurrency, calculateGST } from "@/lib/utils";
import { toast } from "sonner";

// Mock products
const mockProducts = [
  { id: "1", name: "Aashirvaad Shudh Chakki Atta 5kg", sku: "AAS-ATT-5K", price: 260, gstRate: 5, stock: 25, category: "Groceries" },
  { id: "2", name: "Amul Butter 500g", sku: "AMU-BUT-500", price: 275, gstRate: 12, stock: 15, category: "Dairy" },
  { id: "3", name: "Tata Salt 1kg", sku: "TAT-SAL-1K", price: 28, gstRate: 0, stock: 50, category: "Groceries" },
  { id: "4", name: "Fortune Soya Health Oil 1L", sku: "FOR-SOY-1L", price: 145, gstRate: 5, stock: 30, category: "Groceries" },
  { id: "5", name: "Maggi 2-Min Noodles 12-Pack", sku: "MAG-NOO-12P", price: 168, gstRate: 18, stock: 40, category: "Snacks" },
  { id: "6", name: "Surf Excel Easy Wash 1kg", sku: "SUR-EXC-1K", price: 140, gstRate: 18, stock: 12, category: "Household" },
  { id: "7", name: "Dettol Liquid Handwash Refill", sku: "DET-HW-RFL", price: 99, gstRate: 18, stock: 8, category: "Personal Care" },
  { id: "8", name: "Colgate MaxFresh Gel 150g", sku: "COL-MF-150", price: 112, gstRate: 18, stock: 22, category: "Personal Care" },
  { id: "9", name: "Cadbury Dairy Milk Silk", sku: "CAD-DMS-SLK", price: 80, gstRate: 18, stock: 35, category: "Snacks" },
  { id: "10", name: "Britannia Marie Gold 250g", sku: "BRI-MAR-250", price: 35, gstRate: 18, stock: 60, category: "Snacks" },
];

const mockCustomers = [
  { id: "c1", name: "Walk-in Customer", phone: "" },
  { id: "c2", name: "Amit Sharma", phone: "9876543210", balance: 1200 },
  { id: "c3", name: "Priya Patel", phone: "8765432109", balance: 0 },
  { id: "c4", name: "Rajesh Kumar", phone: "7654321098", balance: 450 },
];

interface CartItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  gstRate: number;
  quantity: number;
}

export default function PosPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(mockCustomers[0]);
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState<"fixed" | "percent">("fixed");
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "UPI" | "CARD" | "CREDIT">("CASH");
  const [amountPaid, setAmountPaid] = useState("");
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [lastInvoice, setLastInvoice] = useState<any>(null);

  const barcodeInputRef = useRef<HTMLInputElement>(null);

  // Focus barcode input on mount
  useEffect(() => {
    barcodeInputRef.current?.focus();
  }, []);

  // Filter products by search and category
  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const categories = ["All", "Groceries", "Dairy", "Snacks", "Household", "Personal Care"];

  // Add to cart function
  const addToCart = (product: typeof mockProducts[0]) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          toast.warning(`Cannot exceed available stock of ${product.stock} units.`);
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove / update cart items
  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === id);
      if (!existing) return prevCart;

      const newQty = existing.quantity + delta;
      if (newQty <= 0) {
        return prevCart.filter((item) => item.id !== id);
      }

      const originalProduct = mockProducts.find((p) => p.id === id);
      if (originalProduct && newQty > originalProduct.stock) {
        toast.warning(`Cannot exceed available stock of ${originalProduct.stock} units.`);
        return prevCart;
      }

      return prevCart.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item
      );
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Cart summary calculations
  const summary = useMemo(() => {
    let subtotal = 0;
    let gstAmount = 0;

    cart.forEach((item) => {
      const itemSubtotal = item.price * item.quantity;
      const gstVal = calculateGST(itemSubtotal, item.gstRate);
      subtotal += itemSubtotal;
      gstAmount += gstVal.gstAmount;
    });

    const discAmt =
      discountType === "percent" ? (subtotal * discount) / 100 : discount;

    const total = Math.max(0, subtotal + gstAmount - discAmt);

    return {
      subtotal,
      gstAmount,
      discountAmount: discAmt,
      total,
    };
  }, [cart, discount, discountType]);

  // Handle billing completion
  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    const invoiceNum = `INV-${Date.now().toString().slice(-6)}`;
    const change = paymentMethod === "CASH" ? Math.max(0, Number(amountPaid) - summary.total) : 0;

    const invoice = {
      invoiceNumber: invoiceNum,
      date: new Date().toLocaleString(),
      customer: selectedCustomer,
      items: cart,
      summary,
      paymentMethod,
      amountPaid: paymentMethod === "CASH" ? amountPaid : summary.total,
      change,
    };

    setLastInvoice(invoice);
    setShowReceiptModal(true);
    toast.success("Billing Completed Successfully!");

    // Reset page state
    setCart([]);
    setDiscount(0);
    setAmountPaid("");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-112px)]">
      {/* Products & Search Section */}
      <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 overflow-hidden">
        {/* Search Header */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              ref={barcodeInputRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products or scan barcode..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-hide py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => addToCart(p)}
              className="group cursor-pointer flex flex-col justify-between bg-slate-50 dark:bg-slate-800/40 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900/50 rounded-2xl p-4 transition duration-200 relative"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 mb-2">
                  {p.category}
                </span>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-2">
                  {p.name}
                </h3>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{p.sku}</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {formatCurrency(p.price)}
                </p>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    p.stock > 10
                      ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                      : p.stock > 0
                      ? "bg-amber-50 dark:bg-amber-950/30 text-amber-600"
                      : "bg-red-50 dark:bg-red-950/30 text-red-600"
                  }`}
                >
                  {p.stock > 0 ? `${p.stock} units` : "Out of stock"}
                </span>
              </div>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400">
              <ShoppingCart className="w-12 h-12 stroke-[1.5] mb-2" />
              <p className="text-sm">No products found matching your search</p>
            </div>
          )}
        </div>
      </div>

      {/* Cart & Billing Section */}
      <div className="w-full lg:w-[420px] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 overflow-hidden">
        {/* Customer Profile Picker */}
        <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <select
              value={selectedCustomer.id}
              onChange={(e) => {
                const c = mockCustomers.find((cust) => cust.id === e.target.value);
                if (c) setSelectedCustomer(c);
              }}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
            >
              {mockCustomers.map((cust) => (
                <option key={cust.id} value={cust.id} className="dark:bg-slate-900">
                  {cust.name} {cust.phone ? `(${cust.phone})` : ""}
                </option>
              ))}
            </select>
            {selectedCustomer.id !== "c1" && (
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                Outstanding Credit: {formatCurrency((selectedCustomer as any).balance || 0)}
              </p>
            )}
          </div>
        </div>

        {/* Cart List */}
        <div className="flex-1 overflow-y-auto pr-1 mb-4 space-y-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800"
            >
              <div className="flex-1 min-w-0 pr-3">
                <h4 className="text-xs font-semibold text-slate-800 dark:text-white truncate">
                  {item.name}
                </h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">
                  {formatCurrency(item.price)} + {item.gstRate}% GST
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-300 transition"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-bold text-slate-900 dark:text-white w-6 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-300 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="w-6 h-6 rounded-lg bg-red-50 dark:bg-red-950/30 flex items-center justify-center text-red-500 hover:bg-red-100 transition ml-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {cart.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <ShoppingCart className="w-10 h-10 mb-2 stroke-[1.5]" />
              <p className="text-xs">No items in cart</p>
            </div>
          )}
        </div>

        {/* Calculations Block */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
          {/* Discount input */}
          <div className="flex items-center justify-between gap-4 mb-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Percent className="w-3.5 h-3.5" /> Discount
            </span>
            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-800">
              <input
                type="number"
                value={discount || ""}
                onChange={(e) => setDiscount(Math.max(0, Number(e.target.value)))}
                placeholder="0"
                className="w-16 px-2 py-1 text-xs text-right bg-transparent focus:outline-none"
              />
              <button
                onClick={() => setDiscountType(discountType === "fixed" ? "percent" : "fixed")}
                className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-[10px] font-bold text-slate-600 dark:text-slate-300"
              >
                {discountType === "fixed" ? "₹" : "%"}
              </button>
            </div>
          </div>

          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Subtotal</span>
            <span>{formatCurrency(summary.subtotal)}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>GST Tax</span>
            <span>{formatCurrency(summary.gstAmount)}</span>
          </div>
          {summary.discountAmount > 0 && (
            <div className="flex justify-between text-xs text-emerald-600">
              <span>Discount</span>
              <span>-{formatCurrency(summary.discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-extrabold text-slate-900 dark:text-white pt-2 border-t border-dashed border-slate-200 dark:border-slate-800">
            <span>Grand Total</span>
            <span>{formatCurrency(summary.total)}</span>
          </div>
        </div>

        {/* Payment Selection */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { id: "CASH", label: "Cash", icon: Coins },
              { id: "UPI", label: "UPI", icon: Smartphone },
              { id: "CARD", label: "Card", icon: CreditCard },
              { id: "CREDIT", label: "Credit", icon: Receipt },
            ].map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id as any)}
                  className={`flex flex-col items-center justify-center py-2.5 rounded-xl border text-[10px] font-bold transition ${
                    paymentMethod === method.id
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-md"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4 mb-1" />
                  {method.label}
                </button>
              );
            })}
          </div>

          {/* Cash details entry */}
          {paymentMethod === "CASH" && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 mb-4 animate-fade-up">
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  Amount Received (₹)
                </label>
                <input
                  type="number"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  placeholder={summary.total.toFixed(0)}
                  className="w-full bg-transparent text-sm font-bold mt-1 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
              {Number(amountPaid) > summary.total && (
                <div className="text-right">
                  <span className="block text-[10px] font-bold text-emerald-600">Change Due</span>
                  <span className="text-sm font-black text-emerald-600">
                    {formatCurrency(Number(amountPaid) - summary.total)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Print / Billing CTAs */}
        <button
          onClick={handleCheckout}
          className="w-full py-4 gradient-brand text-white font-extrabold rounded-xl hover:opacity-90 transition shadow-lg flex items-center justify-center gap-2 mt-auto"
        >
          <Receipt className="w-5 h-5" /> Complete Billing (F10)
        </button>
      </div>

      {/* Receipt Modal */}
      {showReceiptModal && lastInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl animate-fade-up">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">GST Invoice / Bill</h3>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Print Area */}
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4 text-slate-800 dark:text-slate-300">
              {/* Header */}
              <div className="text-center">
                <h4 className="text-base font-black uppercase">Verma Kirana Store</h4>
                <p className="text-xs text-slate-500">12, Market Lane, Connaught Place, New Delhi</p>
                <p className="text-xs text-slate-500">GSTIN: 07AAAAA1111A1Z1 | PH: 9876543210</p>
              </div>

              {/* Meta */}
              <div className="border-t border-b border-dashed border-slate-200 dark:border-slate-800 py-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Bill No: <strong className="text-slate-900 dark:text-white">{lastInvoice.invoiceNumber}</strong></span>
                  <span>Date: {lastInvoice.date}</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer: <strong>{lastInvoice.customer.name}</strong></span>
                  {lastInvoice.customer.phone && <span>Ph: {lastInvoice.customer.phone}</span>}
                </div>
              </div>

              {/* Items Table */}
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left font-bold text-slate-500">
                    <th className="py-2">Item</th>
                    <th className="py-2 text-center">Qty</th>
                    <th className="py-2 text-right">Price</th>
                    <th className="py-2 text-right">Amt</th>
                  </tr>
                </thead>
                <tbody>
                  {lastInvoice.items.map((item: any) => (
                    <tr key={item.id} className="border-b border-slate-100 dark:border-slate-800/40">
                      <td className="py-2 font-medium">{item.name}</td>
                      <td className="py-2 text-center">{item.quantity}</td>
                      <td className="py-2 text-right">{formatCurrency(item.price)}</td>
                      <td className="py-2 text-right">
                        {formatCurrency(item.price * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals */}
              <div className="space-y-1.5 text-xs text-right border-t border-dashed border-slate-200 dark:border-slate-800 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span>{formatCurrency(lastInvoice.summary.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">GST Tax</span>
                  <span>{formatCurrency(lastInvoice.summary.gstAmount)}</span>
                </div>
                {lastInvoice.summary.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(lastInvoice.summary.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Grand Total</span>
                  <span>{formatCurrency(lastInvoice.summary.total)}</span>
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Payment Mode</span>
                  <span className="font-bold">{lastInvoice.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Paid Amount</span>
                  <span className="font-bold">
                    {formatCurrency(Number(lastInvoice.amountPaid) || lastInvoice.summary.total)}
                  </span>
                </div>
                {lastInvoice.change > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span className="font-medium">Change Returned</span>
                    <span className="font-bold">{formatCurrency(lastInvoice.change)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* CTAs */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex gap-3">
              <button
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-md"
              >
                <Printer className="w-4 h-4" /> Thermal Print
              </button>
              <button
                onClick={() => {
                  toast.success("Invoice shared on WhatsApp!");
                }}
                className="flex-1 py-3 px-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition flex items-center justify-center gap-2 shadow-md"
              >
                <Share2 className="w-4 h-4" /> WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
