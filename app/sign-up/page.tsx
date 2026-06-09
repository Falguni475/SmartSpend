"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Name is required"),

  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .regex(/^\S+$/, "Username cannot contain spaces"),

  email: z.string().email("Enter a valid email"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

export default function SignUpPage() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Account created successfully!");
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
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 shadow-2xl shadow-purple-500/10"
      >

        {/* LOGO */}
        <div className="text-center">

          <h1 className="text-5xl font-black text-white">
            Smart<span className="text-cyan-400">Spend</span>
          </h1>

          <p className="mt-4 text-white/70">
            Create your intelligent financial workspace.
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 space-y-5"
        >

          {/* NAME */}
          <div>

            <label className="text-sm text-white/70">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              {...register("name")}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 outline-none text-white focus:border-cyan-400 transition"
            />

            {errors.name && (
              <p className="text-red-400 text-sm mt-2">
                {errors.name.message}
              </p>
            )}

          </div>

          {/* USERNAME */}
          <div>

            <label className="text-sm text-white/70">
              Username
            </label>

            <input
              type="text"
              placeholder="anshul"
              {...register("username")}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 outline-none text-white focus:border-cyan-400 transition"
            />

            {errors.username && (
              <p className="text-red-400 text-sm mt-2">
                {errors.username.message}
              </p>
            )}

          </div>

          {/* EMAIL */}
          <div>

            <label className="text-sm text-white/70">
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 outline-none text-white focus:border-cyan-400 transition"
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email.message}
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

          {/* BUTTON */}
          <Button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black py-6 rounded-2xl text-lg font-semibold hover:scale-[1.02] transition shadow-2xl shadow-cyan-500/30"
          >
            Create Account
          </Button>

        </form>

        {/* FOOTER */}
        <p className="text-center text-white/50 text-sm mt-8">
          Already have an account?

          <Link
            href="/sign-in"
            className="text-cyan-400 ml-1 hover:text-cyan-300 transition"
          >
            Sign In
          </Link>

        </p>

      </motion.div>

    </main>
  );
}