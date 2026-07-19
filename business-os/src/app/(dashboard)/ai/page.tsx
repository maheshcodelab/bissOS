"use client";

import { useState } from "react";
import { Sparkles, Send, ArrowRight, Loader2, Award, Zap, Brain, MessageSquare } from "lucide-react";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const mockResponses: Record<string, string> = {
  "how much profit did i make today?": "Today's net profit is **₹18,450**, which is **12% higher** than yesterday. Your top-grossing category is *Groceries*.",
  "how much profit today?": "Today's net profit is **₹18,450**, which is **12% higher** than yesterday. Your top-grossing category is *Groceries*.",
  "which products should i reorder?": "Based on sales trends, you should reorder:\n\n*   **Amul Butter 500g** (3 items left, average sale: 2/day)\n*   **Tata Salt 1kg** (5 items left, average sale: 4/day)\n*   **Dettol Liquid Handwash Refill** (8 items left, average sale: 1/day)",
  "which products to reorder?": "Based on sales trends, you should reorder:\n\n*   **Amul Butter 500g** (3 items left, average sale: 2/day)\n*   **Tata Salt 1kg** (5 items left, average sale: 4/day)\n*   **Dettol Liquid Handwash Refill** (8 items left, average sale: 1/day)",
  "which customers owe me money?": "You have **₹12,120** in outstanding customer credit. The top debtors are:\n\n1.  **Suresh Gupta**: ₹6,100 (due for 15 days)\n2.  **Rajesh Kumar**: ₹4,500 (due for 8 days)\n3.  **Amit Sharma**: ₹1,200 (due for 3 days)",
  "which products haven't sold in 60 days?": "Dead Stock identified:\n\n*   **Lotus Facial Kit (Cosmetics)**: 15 units (last sold: 72 days ago)\n*   **Dettol Handwash Refill**: 8 units (last sold: 61 days ago)\n*   **Colgate MaxFresh Gel 150g**: 22 units (slow moving: last sold 48 days ago)",
  "default": "I can help you analyze your BusinessOS reports, inventory, sales trends, and customer dues. Try asking:\n\n*   *\"How much profit today?\"*\n*   *\"Which products to reorder?\"*\n*   *\"Which customers owe me money?\"*"
};

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Namaste! I am your **BusinessOS AI Assistant**. Ask me anything about your shop's sales, profits, inventory, or customer credit dues. I speak both English & Hindi!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const normalizedText = text.toLowerCase().trim();
    const replyText = mockResponses[normalizedText] || mockResponses["default"];

    const assistantMessage: Message = { role: "assistant", content: replyText };
    setMessages((prev) => [...prev, assistantMessage]);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-[calc(100vh-112px)]">
      {/* AI Assistant Chat Console */}
      <div className="xl:col-span-2 flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-3 p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">BusinessOS AI</h2>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold">
                GPT-4 powered
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Ask questions in English or Hindi (voice support)</p>
          </div>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} animate-fade-up`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                }`}
              >
                {/* Parse simple bullet points and bold formatting for mock replies */}
                <div
                  className="space-y-1.5 whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{
                    __html: m.content
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                      .replace(/\*(.*?)\*/g, "<em>$1</em>")
                  }}
                />
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-2xl px-4 py-3 text-xs flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                <span>AI is thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick query chips */}
        <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 overflow-x-auto flex gap-2 scrollbar-hide">
          {[
            "How much profit today?",
            "Which products to reorder?",
            "Which customers owe me money?",
            "Which products haven't sold in 60 days?",
          ].map((chip) => (
            <button
              key={chip}
              onClick={() => handleSend(chip)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-[10px] font-bold text-slate-600 dark:text-slate-400 whitespace-nowrap hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/20 dark:hover:text-indigo-400 transition"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
            placeholder="Type your question here (e.g. How much profit did I make today?)..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={() => handleSend(input)}
            className="w-10 h-10 rounded-xl gradient-brand text-white flex items-center justify-center hover:opacity-90 transition shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Business Health Score Widget */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Business Health</h3>
          </div>

          <div className="relative w-36 h-36 mx-auto mb-6 flex items-center justify-center">
            {/* Circular Progress SVG */}
            <svg className="absolute w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="64"
                strokeWidth="10"
                stroke="currentColor"
                fill="transparent"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="72"
                cy="72"
                r="64"
                strokeWidth="10"
                strokeDasharray={402}
                strokeDashoffset={402 - (402 * 78) / 100}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                className="text-indigo-600 dark:text-indigo-500"
              />
            </svg>
            <div className="text-center">
              <span className="text-3xl font-black text-slate-900 dark:text-white">78</span>
              <span className="block text-[10px] text-slate-400 mt-0.5">Health Score</span>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: "Sales Growth", score: "84%", status: "Strong", color: "text-emerald-500" },
              { label: "Inventory Turnover", score: "62%", status: "Moderate", color: "text-amber-500" },
              { label: "Outstanding Credit Dues", score: "70%", status: "Good", color: "text-indigo-500" },
              { label: "Operating Margins", score: "88%", status: "Strong", color: "text-emerald-500" },
            ].map((metric, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs border-b border-slate-100 dark:border-slate-800/40 pb-3">
                <span className="text-slate-600 dark:text-slate-400 font-medium">{metric.label}</span>
                <div className="text-right">
                  <span className="font-bold text-slate-900 dark:text-white">{metric.score}</span>
                  <span className={`block text-[9px] font-black uppercase mt-0.5 ${metric.color}`}>
                    {metric.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl flex gap-3 items-center">
          <Zap className="w-5 h-5 text-indigo-500 flex-shrink-0" />
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal">
            AI Insight: <strong>Reordering stock</strong> faster could boost health score by <strong>5 points</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
