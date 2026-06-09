
"use client";
import Link from "next/link";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Brain,
  TrendingUp,
  Wallet,
  ShieldCheck,
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,255,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.15),transparent_30%)]" />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* GLOW ORBS */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />

      {/* NAVBAR */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-black tracking-tight"
        >
          Smart<span className="text-cyan-400">Spend</span>
        </motion.h1>

        <div className="hidden md:flex items-center gap-8 text-gray-300">
          <a href="#" className="hover:text-white transition">
            Features
          </a>

          <a href="#" className="hover:text-white transition">
            Insights
          </a>

          <a href="#" className="hover:text-white transition">
            Dashboard
          </a>

          <a href="#" className="hover:text-white transition">
            Pricing
          </a>
        </div>

        <Link href="/sign-up">

  <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:scale-105 transition">
    Get Started
  </Button>

</Link>

      </nav>

      {/* FLOATING LEFT CARD */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute left-10 top-40 hidden lg:block z-10"
      >
        <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-6 rounded-3xl w-[260px] shadow-2xl shadow-cyan-500/10">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">
                Total Balance
              </p>

              <h2 className="text-4xl font-bold mt-2 text-cyan-400">
                ₹2.4L
              </h2>
            </div>

            <Wallet className="text-cyan-400" size={34} />
          </div>

          <div className="mt-6 flex items-end gap-2 h-24">
            <div className="w-3 bg-cyan-400 rounded-full h-10" />
            <div className="w-3 bg-cyan-400 rounded-full h-16" />
            <div className="w-3 bg-cyan-400 rounded-full h-12" />
            <div className="w-3 bg-purple-400 rounded-full h-20" />
            <div className="w-3 bg-cyan-400 rounded-full h-16" />
            <div className="w-3 bg-purple-400 rounded-full h-24" />
          </div>

        </Card>
      </motion.div>

      {/* FLOATING RIGHT CARD */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute right-10 top-52 hidden lg:block z-10"
      >
        <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-6 rounded-3xl w-[280px] shadow-2xl shadow-purple-500/10">

          <div className="flex items-center gap-3">
            <Brain className="text-purple-400" />
            <h3 className="text-xl font-semibold text-white">
              AI Insight
            </h3>
          </div>

          <p className="mt-4 text-white/90 leading-relaxed">
            Your food spending increased by 28% this month.
            Reducing weekend orders could save ₹4,200.
          </p>

          <div className="mt-6 h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[72%] bg-gradient-to-r from-cyan-400 to-purple-500" />
          </div>

        </Card>
      </motion.div>

      {/* HERO */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-24">

        {/* TAG */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-2 rounded-full text-sm text-white/90 mb-8"
        >
          AI-Powered Financial Intelligence
        </motion.div>

        {/* MAIN TITLE */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-7xl md:text-[10rem] font-black leading-none tracking-tight"
        >

          <span className="bg-gradient-to-r from-white via-cyan-300 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.8)]">
            Smart
          </span>

          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(168,85,247,0.8)]">
            Spend
          </span>

        </motion.h1>

        {/* SUBTEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-3xl text-lg md:text-2xl text-white/80 leading-relaxed"
        >
          Understand spending behavior, forecast future expenses,
          detect subscriptions, and optimize financial decisions
          using intelligent analytics.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-5"
        >

          <Link href="/dashboard">

  <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black px-8 py-6 text-lg rounded-2xl hover:scale-105 transition shadow-2xl shadow-cyan-500/30">
    Launch Dashboard
  </Button>

</Link>

          <Button
            variant="outline"
            className="border-white/10 bg-white/5 backdrop-blur-xl px-8 py-6 text-lg rounded-2xl hover:bg-white/10 text-white"
          >
            Explore Features
          </Button>

        </motion.div>

      </section>

      {/* FEATURES */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 px-8 pb-24 mt-28 max-w-7xl mx-auto">

        <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl shadow-cyan-500/10">
          <TrendingUp className="text-cyan-400 mb-5" size={40} />

          <h3 className="text-2xl font-bold text-white">
            Smart Analytics
          </h3>

          <p className="mt-4 text-white">
            Detect spending trends and understand financial behavior patterns instantly.
          </p>
        </Card>

        <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl shadow-purple-500/10">
          <Brain className="text-purple-400 mb-5" size={40} />

          <h3 className="text-2xl font-bold text-white">
            AI Predictions
          </h3>

          <p className="mt-4 text-white">
            Forecast upcoming expenses and receive intelligent recommendations.
          </p>
        </Card>

        <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl shadow-emerald-500/10">
          <ShieldCheck className="text-emerald-400 mb-5" size={40} />

          <h3 className="text-2xl font-bold text-white">
            Privacy First
          </h3>

          <p className="mt-4 text-white">
            Your financial data stays protected with local-first analytics processing.
          </p>
        </Card>

      </section>
      {/* DASHBOARD PREVIEW */}

      <section className="relative z-10 px-8 pb-32">

        <div className="max-w-7xl mx-auto">

          {/* SECTION TITLE */}
          <div className="text-center mb-16">

            <p className="text-cyan-400 font-semibold tracking-widest uppercase">
              Dashboard Preview
            </p>

            <h2 className="text-5xl md:text-6xl font-black mt-4">
              Financial Intelligence
              <span className="text-cyan-400"> Dashboard</span>
            </h2>

            <p className="mt-6 text-white/70 max-w-2xl mx-auto text-lg">
              Track spending, monitor subscriptions,
              detect financial patterns, and forecast
              future expenses using intelligent analytics.
            </p>

          </div>

          {/* DASHBOARD MOCKUP */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

            {/* SIDEBAR */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

              <h3 className="text-2xl font-bold mb-10">
                SmartSpend
              </h3>

              <div className="space-y-5 text-white/70">

                <div className="bg-cyan-400/20 text-cyan-300 px-4 py-3 rounded-xl">
                  Dashboard
                </div>

                <div className="hover:text-white transition cursor-pointer">
                  Analytics
                </div>

                <div className="hover:text-white transition cursor-pointer">
                  Transactions
                </div>

                <div className="hover:text-white transition cursor-pointer">
                  AI Insights
                </div>

                <div className="hover:text-white transition cursor-pointer">
                  Goals
                </div>

              </div>

            </div>

            {/* MAIN CONTENT */}
            <div className="lg:col-span-3 space-y-6">

              {/* TOP CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-6 rounded-3xl">

                  <p className="text-white/70">
                    Monthly Spending
                  </p>

                  <h3 className="text-4xl font-bold mt-4 text-cyan-400">
                    ₹48,200
                  </h3>

                  <p className="text-emerald-400 mt-3">
                    +12% from last month
                  </p>

                </Card>

                <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-6 rounded-3xl">

                  <p className="text-white/70">
                    Savings Potential
                  </p>

                  <h3 className="text-4xl font-bold mt-4 text-purple-400">
                    ₹9,400
                  </h3>

                  <p className="text-cyan-400 mt-3">
                    AI recommendations available
                  </p>

                </Card>

                <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-6 rounded-3xl">

                  <p className="text-white/70">
                    Financial Score
                  </p>

                  <h3 className="text-4xl font-bold mt-4 text-emerald-400">
                    87/100
                  </h3>

                  <p className="text-white/70 mt-3">
                    Excellent stability
                  </p>

                </Card>

              </div>

              {/* CHART + INSIGHTS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* CHART */}
                <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-xl p-8 rounded-3xl">

                  <div className="flex items-center justify-between">

                    <h3 className="text-2xl font-bold text-white">
  Spending Trends
</h3>

                    <p className="text-cyan-400">
                      Last 6 Months
                    </p>

                  </div>

                  {/* FAKE CHART */}
                  <div className="mt-10 flex items-end gap-4 h-64">

                    <div className="flex-1 bg-cyan-400/80 rounded-t-3xl h-[35%]" />
                    <div className="flex-1 bg-cyan-400/80 rounded-t-3xl h-[50%]" />
                    <div className="flex-1 bg-purple-400/80 rounded-t-3xl h-[45%]" />
                    <div className="flex-1 bg-cyan-400/80 rounded-t-3xl h-[70%]" />
                    <div className="flex-1 bg-purple-400/80 rounded-t-3xl h-[60%]" />
                    <div className="flex-1 bg-cyan-400 rounded-t-3xl h-[90%]" />

                  </div>

                </Card>

                {/* AI INSIGHTS */}
                <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-8 rounded-3xl">

                  <h3 className="text-2xl font-bold text-white/90">
                    AI Insights
                  </h3>

                  <div className="space-y-5 mt-8">

                    <div className="border border-white/10 rounded-2xl p-4 bg-white/5">
                      <p className="text-white/90">
                        Food spending increased 28% this month.
                      </p>
                    </div>

                    <div className="border border-white/10 rounded-2xl p-4 bg-white/5">
                      <p className="text-white/90">
                        3 unused subscriptions detected.
                      </p>
                    </div>

                    <div className="border border-white/10 rounded-2xl p-4 bg-white/5">
                      <p className="text-white/90">
                        Potential yearly savings: ₹52,000
                      </p>
                    </div>

                  </div>

                </Card>

              </div>

            </div>

          </div>

        </div>

      </section>
    </main>
  );
}