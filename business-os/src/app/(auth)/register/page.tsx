"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { toast } from "sonner";
import { Store, Loader2, ArrowRight, ArrowLeft, Check, Smartphone, MapPin, Mail, Lock, User } from "lucide-react";
import { BUSINESS_TYPES } from "@/lib/utils";

const stepOneSchema = z.object({
  businessType: z.string().min(1, "Please select your business type"),
});

const stepTwoSchema = z.object({
  businessName: z.string().min(2, "Business name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  city: z.string().min(2, "City name must be at least 2 characters"),
  gstin: z.string().optional(),
});

const stepThreeSchema = z.object({
  ownerName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type StepOneForm = z.infer<typeof stepOneSchema>;
type StepTwoForm = z.infer<typeof stepTwoSchema>;
type StepThreeForm = z.infer<typeof stepThreeSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    businessType: "",
    businessName: "",
    phone: "",
    city: "",
    gstin: "",
    ownerName: "",
    email: "",
    password: "",
  });

  const {
    register: regStepOne,
    handleSubmit: handleStepOne,
    formState: { errors: errorsStep1 },
    setValue: setValStep1,
    watch: watchStep1,
  } = useForm<StepOneForm>({
    resolver: zodResolver(stepOneSchema),
    defaultValues: { businessType: formData.businessType },
  });

  const {
    register: regStepTwo,
    handleSubmit: handleStepTwo,
    formState: { errors: errorsStep2 },
  } = useForm<StepTwoForm>({
    resolver: zodResolver(stepTwoSchema),
    defaultValues: {
      businessName: formData.businessName,
      phone: formData.phone,
      city: formData.city,
      gstin: formData.gstin,
    },
  });

  const {
    register: regStepThree,
    handleSubmit: handleStepThree,
    formState: { errors: errorsStep3 },
  } = useForm<StepThreeForm>({
    resolver: zodResolver(stepThreeSchema),
    defaultValues: {
      ownerName: formData.ownerName,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.password,
    },
  });

  const onStepOneSubmit = (data: StepOneForm) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const onStepTwoSubmit = (data: StepTwoForm) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(3);
  };

  const onStepThreeSubmit = async (data: StepThreeForm) => {
    setIsLoading(true);
    const finalData = { ...formData, ...data };
    try {
      const result = await signUp.email({
        email: finalData.email,
        password: finalData.password,
        name: finalData.ownerName,
        phone: finalData.phone,
        role: "OWNER",
      } as any);

      if (result.error) {
        toast.error(result.error.message || "Registration failed");
      } else {
        toast.success("Account created successfully!");
        router.push("/dashboard");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectedType = watchStep1("businessType");

  return (
    <div className="animate-fade-up">
      {/* Brand */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-brand mb-3 shadow-lg">
          <Store className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white">BusinessOS</h1>
        <p className="text-slate-400 text-sm mt-0.5">AI-Powered Business Management</p>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between mb-6 px-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border transition ${
                step >= s
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-white/10 border-white/20 text-slate-400"
              }`}
            >
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 3 && (
              <div
                className={`h-0.5 flex-1 mx-2 transition ${
                  step > s ? "bg-indigo-500" : "bg-white/10"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="glass rounded-2xl p-6 sm:p-8 shadow-2xl">
        {step === 1 && (
          <form onSubmit={handleStepOne(onStepOneSubmit)}>
            <h2 className="text-xl font-semibold text-white mb-2">What do you sell?</h2>
            <p className="text-slate-400 text-sm mb-6">Select your primary business type</p>

            <div className="grid grid-cols-2 gap-3 mb-6 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
              {BUSINESS_TYPES.map((type) => {
                const isSelected = selectedType === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setValStep1("businessType", type.value)}
                    className={`p-4 rounded-xl border text-left transition ${
                      isSelected
                        ? "bg-indigo-600/30 border-indigo-400 text-white"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    <p className="text-sm font-semibold truncate">{type.label}</p>
                  </button>
                );
              })}
            </div>
            {errorsStep1.businessType && (
              <p className="text-red-400 text-xs mt-1 mb-4">{errorsStep1.businessType.message}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 gradient-brand text-white font-semibold rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2 shadow-lg"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleStepTwo(onStepTwoSubmit)}>
            <h2 className="text-xl font-semibold text-white mb-2">Business details</h2>
            <p className="text-slate-400 text-sm mb-6">Tell us more about your store</p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Business Name *</label>
                <div className="relative">
                  <input
                    {...regStepTwo("businessName")}
                    type="text"
                    placeholder="e.g., Verma Kirana Store"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <Store className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep2.businessName && (
                  <p className="text-red-400 text-xs mt-1">{errorsStep2.businessName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone Number *</label>
                <div className="relative">
                  <input
                    {...regStepTwo("phone")}
                    type="tel"
                    placeholder="9876543210"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep2.phone && <p className="text-red-400 text-xs mt-1">{errorsStep2.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">City / Town *</label>
                <div className="relative">
                  <input
                    {...regStepTwo("city")}
                    type="text"
                    placeholder="e.g., Delhi"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep2.city && <p className="text-red-400 text-xs mt-1">{errorsStep2.city.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">GSTIN (Optional)</label>
                <input
                  {...regStepTwo("gstin")}
                  type="text"
                  placeholder="07AAAAA1111A1Z1"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 px-4 bg-white/10 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/20 transition flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 gradient-brand text-white font-semibold rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2 shadow-lg"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleStepThree(onStepThreeSubmit)}>
            <h2 className="text-xl font-semibold text-white mb-2">Create Owner Account</h2>
            <p className="text-slate-400 text-sm mb-6">Enter your personal credentials to manage BusinessOS</p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name *</label>
                <div className="relative">
                  <input
                    {...regStepThree("ownerName")}
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep3.ownerName && (
                  <p className="text-red-400 text-xs mt-1">{errorsStep3.ownerName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email address *</label>
                <div className="relative">
                  <input
                    {...regStepThree("email")}
                    type="email"
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep3.email && <p className="text-red-400 text-xs mt-1">{errorsStep3.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Password *</label>
                <div className="relative">
                  <input
                    {...regStepThree("password")}
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep3.password && (
                  <p className="text-red-400 text-xs mt-1">{errorsStep3.password.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Confirm Password *</label>
                <div className="relative">
                  <input
                    {...regStepThree("confirmPassword")}
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                  />
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
                {errorsStep3.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1">{errorsStep3.confirmPassword.message}</p>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={isLoading}
                className="w-1/3 py-3 px-4 bg-white/10 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/20 transition flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-3 px-4 gradient-brand text-white font-semibold rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Registering...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </div>
          </form>
        )}

        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
