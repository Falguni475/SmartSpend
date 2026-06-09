"use client";

import Link from "next/link";

type Props = {
  active:
    | "dashboard"
    | "analytics"
    | "transactions"
    | "subscriptions"
    | "ai-insights"
    | "goals";
};

export default function Sidebar({
  active,
}: Props) {

  const linkClass =
    "text-white/70 hover:text-white transition cursor-pointer px-5 py-3 block rounded-2xl";

  const activeClass =
    "bg-cyan-400/20 text-cyan-300 px-5 py-3 rounded-2xl font-medium block border border-cyan-400/20";

  return (

    <aside className="w-72 border-r border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hidden md:flex flex-col">

      {/* LOGO */}
      <div>

        <h1 className="text-4xl font-black text-white">
          Smart
          <span className="text-cyan-400">
            Spend
          </span>
        </h1>

        <p className="text-white/40 text-sm mt-2">
          AI Personal Finance
        </p>

      </div>

      {/* NAVIGATION */}
      <div className="mt-14 space-y-3">

        <Link
          href="/dashboard"
          className={
            active === "dashboard"
              ? activeClass
              : linkClass
          }
        >
          Dashboard
        </Link>

        <Link
          href="/analytics"
          className={
            active === "analytics"
              ? activeClass
              : linkClass
          }
        >
          Analytics
        </Link>

        <Link
          href="/transactions"
          className={
            active === "transactions"
              ? activeClass
              : linkClass
          }
        >
          Transactions
        </Link>

        <Link
          href="/subscriptions"
          className={
            active === "subscriptions"
              ? activeClass
              : linkClass
          }
        >
          Subscriptions
        </Link>

        <Link
          href="/ai-insights"
          className={
            active === "ai-insights"
              ? activeClass
              : linkClass
          }
        >
          Finni AI
        </Link>

        <Link
          href="/goals"
          className={
            active === "goals"
              ? activeClass
              : linkClass
          }
        >
          Savings Goals
        </Link>

      </div>

      {/* FOOTER */}
      <div className="mt-auto pt-10">

        <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-5">

          <p className="text-white/60 text-sm">
            Financial Health
          </p>

          <h2 className="text-3xl font-black text-cyan-400 mt-2">
            82/100
          </h2>

          <p className="text-emerald-400 text-sm mt-2">
            Excellent
          </p>

        </div>

      </div>

    </aside>

  );

}