"use client";
import BackToHomeButton from "@/components/buttons/BackToHomeButton";
import ButtonLoader from "@/components/buttons/ButtonLoader";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  PiArrowRightBold,
  PiEnvelopeSimpleBold,
  PiLockKeyBold,
} from "react-icons/pi";

function Page() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Login failed");
        return;
      }

      toast.success("Welcome back!");
      setFormData({
        email: "",
        password: "",
      });
      window.location.href = "/dashboard";
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#F9FBFA] flex items-center justify-center p-6 relative overflow-hidden text-[#2D3436]">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-lime-100 rounded-full blur-3xl opacity-40"></div>

      <div className="w-full max-w-md z-10">
        <BackToHomeButton />

        <div className="bg-white rounded-[40px] p-10 shadow-2xl shadow-emerald-900/5 border border-emerald-50 relative overflow-hidden">
          {/* Accent Line at the top */}
          <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-emerald-500 to-lime-400"></div>

          {/* Header */}
          <div className="text-center mb-10 mt-2">
            <div className="w-14 h-14 bg-[#064E3B] rounded-2xl flex items-center justify-center rotate-3 shadow-lg shadow-emerald-900/20 mx-auto mb-6 transition-transform hover:rotate-0 cursor-pointer">
              <span className="text-white font-black text-2xl italic">R</span>
            </div>
            <h1 className="text-3xl font-black text-[#064E3B] uppercase italic leading-none">
              Welcome <br />{" "}
              <span className="text-emerald-500 not-italic underline decoration-lime-400 underline-offset-4 decoration-4">
                Back.
              </span>
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {" "}
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Designer Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-emerald-500 transition-colors">
                  <PiEnvelopeSimpleBold size={20} />
                </div>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="hello@roomgen.com"
                  className="w-full bg-emerald-50/30 border border-emerald-100 text-[#064E3B] text-sm rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 block p-4 pl-12 outline-none transition-all placeholder:text-slate-300"
                />
              </div>
            </div>
            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  Password
                </label>
                <a
                  href="#"
                  className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-400"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-300 group-focus-within:text-emerald-500 transition-colors">
                  <PiLockKeyBold size={20} />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-emerald-50/30 border border-emerald-100 text-[#064E3B] text-sm rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 block p-4 pl-12 outline-none transition-all placeholder:text-slate-300"
                />
              </div>
            </div>
            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#064E3B] text-white font-black py-4 rounded-2xl hover:bg-emerald-800 hover:scale-[1.01] transition-all uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 flex items-center justify-center gap-3 mt-8 group"
            >
              {loading ? (
                <ButtonLoader />
              ) : (
                <>
                  Sign In
                  <PiArrowRightBold
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-8 flex items-center">
            <div className="grow border-t border-emerald-100"></div>
            <span className="shrink mx-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              Or continue with
            </span>
            <div className="grow border-t border-emerald-100"></div>
          </div>

          {/* Footer Link */}
          <p className="text-center mt-8 text-xs text-slate-400 font-medium tracking-tight">
            New to the roomgen?{" "}
            <Link
              href="/signin"
              className="text-emerald-600 font-black uppercase tracking-widest hover:underline ml-1"
            >
              Join Now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Page;
