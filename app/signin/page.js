"use client";

import BackToHomeButton from "@/components/buttons/BackToHomeButton";
import ButtonLoader from "@/components/buttons/ButtonLoader";
import Link from "next/link";
import { useState } from "react";
import {
  PiEnvelopeSimpleBold,
  PiLockKeyBold,
  PiMagicWandBold,
  PiUserBold,
} from "react-icons/pi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

function Page() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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
      console.log(formData);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Signup failed");
        return;
      }

      toast.success("Account created successfully");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      router.push("/dashboard");
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      //nandanipabbar421@gmail.com
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#F9FBFA] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-lime-100 rounded-full blur-3xl opacity-50"></div>

      <div className="w-full max-w-md z-10">
        <BackToHomeButton />

        <div className="bg-white rounded-[40px] p-10 shadow-xl shadow-emerald-900/5 border border-emerald-50">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-[#064E3B] uppercase italic">
              Join <span className="text-emerald-500 not-italic">Room-Gen</span>
            </h1>
            <p className="text-slate-400 text-sm font-medium mt-2">
              Start transforming your space with AI
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                  <PiUserBold size={20} />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  required
                  placeholder="Ayan Maity"
                  className="w-full bg-emerald-50/50 border border-emerald-100 text-[#064E3B] text-sm rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent block p-4 pl-12 outline-none transition-all placeholder:text-slate-300"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                  <PiEnvelopeSimpleBold size={20} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  required
                  placeholder="name@company.com"
                  className="w-full bg-emerald-50/50 border border-emerald-100 text-[#064E3B] text-sm rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent block p-4 pl-12 outline-none transition-all placeholder:text-slate-300"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                  <PiLockKeyBold size={20} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  name="password"
                  required
                  className="w-full bg-emerald-50/50 border border-emerald-100 text-[#064E3B] text-sm rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent block p-4 pl-12 outline-none transition-all placeholder:text-slate-300"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Confirm Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                  <PiLockKeyBold size={20} />
                </div>
                <input
                  placeholder="••••••••"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  required
                  className="w-full bg-emerald-50/50 border border-emerald-100 text-[#064E3B] text-sm rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent block p-4 pl-12 outline-none transition-all placeholder:text-slate-300"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 text-white font-black py-4 rounded-2xl hover:bg-emerald-600 hover:scale-[1.02] transition-all uppercase tracking-widest text-sm shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3 mt-8"
              disabled={loading}
            >
              {loading ? (
                <ButtonLoader />
              ) : (
                <>
                  <PiMagicWandBold size={20} /> Create Account
                </>
              )}
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-slate-400 font-medium">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-emerald-600 font-bold hover:underline"
            >
              Log In
            </Link>
          </p>
        </div>

        <p className="text-center mt-6 text-[10px] text-slate-400 uppercase tracking-widest leading-loose">
          By signing up, you agree to our <br />
          <span className="text-[#064E3B] font-bold">
            Terms of Service
          </span> and{" "}
          <span className="text-[#064E3B] font-bold">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

export default Page;
