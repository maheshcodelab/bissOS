import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options,
  }).format(d);
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-IN").format(num);
}

export function generateInvoiceNumber(prefix = "INV"): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const random = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}-${year}${month}-${random}`;
}

export function calculateGST(amount: number, gstRate: number): {
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
  cgst: number;
  sgst: number;
} {
  const gstAmount = (amount * gstRate) / 100;
  return {
    baseAmount: amount,
    gstAmount,
    totalAmount: amount + gstAmount,
    cgst: gstAmount / 2,
    sgst: gstAmount / 2,
  };
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function truncate(str: string, length: number): string {
  return str.length > length ? `${str.slice(0, length)}...` : str;
}

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export const GST_RATES = [0, 5, 12, 18, 28];

export const PAYMENT_METHODS = [
  { value: "CASH", label: "Cash", icon: "💵" },
  { value: "UPI", label: "UPI", icon: "📱" },
  { value: "CARD", label: "Card", icon: "💳" },
  { value: "CREDIT", label: "Credit", icon: "📋" },
  { value: "WALLET", label: "Wallet", icon: "👛" },
  { value: "BANK_TRANSFER", label: "Bank Transfer", icon: "🏦" },
];

export const BUSINESS_TYPES = [
  { value: "KIRANA_STORE", label: "Kirana Store" },
  { value: "CLOTHING_STORE", label: "Clothing Store" },
  { value: "FOOTWEAR_STORE", label: "Footwear Store" },
  { value: "ELECTRONICS_SHOP", label: "Electronics Shop" },
  { value: "MOBILE_SHOP", label: "Mobile Shop" },
  { value: "COSMETIC_STORE", label: "Cosmetic Store" },
  { value: "GIFT_SHOP", label: "Gift Shop" },
  { value: "HARDWARE_STORE", label: "Hardware Store" },
  { value: "STATIONERY_SHOP", label: "Stationery Shop" },
  { value: "GENERAL_RETAIL", label: "General Retail" },
];
