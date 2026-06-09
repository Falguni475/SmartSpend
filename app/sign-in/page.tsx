"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  login: z
    .string()
    .min(3, "Enter your email or username"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

export default function SignInPage() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Signed in successfully!");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white flex items-center justify-center px-6">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,255,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.15),transparent_30%)]" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* GLOW */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px]" />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 shadow-2xl shadow-cyan-500/10"
      >

        {/* LOGO */}
        <div className="text-center">

          <h1 className="text-5xl font-black tracking-tight text-white">
            Smart<span className="text-cyan-400">Spend</span>
          </h1>

          <p className="mt-4 text-white/70">
            Welcome back to your financial intelligence platform.
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 space-y-5"
        >

          {/* LOGIN */}
          <div>

            <label className="text-sm text-white/70">
              Email or Username
            </label>

            <input
              type="text"
              placeholder="you@example.com"
              {...register("login")}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 outline-none text-white focus:border-cyan-400 transition"
            />

            {errors.login && (
              <p className="text-red-400 text-sm mt-2">
                {errors.login.message}
              </p>
            )}

          </div>

          {/* PASSWORD */}
          <div>

            <label className="text-sm text-white/70">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              {...register("password")}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 outline-none text-white focus:border-cyan-400 transition"
            />

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* OPTIONS */}
          <div className="flex items-center justify-between mt-2">

            <label className="flex items-center gap-2 text-sm text-white/70 cursor-pointer">

              <input
                type="checkbox"
                className="accent-cyan-400"
              />

              Remember Me

            </label>

            <button
              type="button"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition"
            >
              Forgot Password?
            </button>

          </div>

          {/* BUTTON */}
          <Button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black py-6 rounded-2xl text-lg font-semibold hover:scale-[1.02] transition shadow-2xl shadow-cyan-500/30"
          >
            Sign In
          </Button>

        </form>

        {/* FOOTER */}
        <p className="text-center text-white/50 text-sm mt-8">
          Don’t have an account?

          <Link
            href="/sign-up"
            className="text-cyan-400 ml-1 hover:text-cyan-300 transition"
          >
            Sign Up
          </Link>

        </p>

      </motion.div>

    </main>
  );
}