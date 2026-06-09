"use client";

import Link from "next/link";

import CategoryPieChart from "@/components/dashboard/CategoryPieChart";

import MonthlyBarChart from "@/components/dashboard/MonthlyBarChart";

import { useTransactions } from "@/context/TransactionsContext";

import { useMemo } from "react";

export default function AnalyticsPage() {

  const { transactions } =
    useTransactions();

  /* CATEGORY DATA */
  const categoryData = useMemo(() => {

    const map: Record<string, number> = {};

    transactions.forEach((txn) => {

      if (txn.Type !== "Expense") return;

      const category =
        txn.Category || "Others";

      const amount =
        Number(txn.Amount);

      if (isNaN(amount)) return;

      map[category] =
        (map[category] || 0) + amount;

    });

    return Object.entries(map)
      .map(([name, value]) => ({
        name,
        value,
      }))
      .sort((a, b) => b.value - a.value);

  }, [transactions]);

  /* MONTHLY DATA */
  const monthlyData = useMemo(() => {

    const map: Record<string, number> = {};

    transactions.forEach((txn) => {

      if (txn.Type !== "Expense") return;

      const amount =
        Number(txn.Amount);

      if (isNaN(amount)) return;

      const date =
        new Date(txn.Date);

      const month =
        date.toLocaleString("default", {
          month: "short",
        });

      map[month] =
        (map[month] || 0) + amount;

    });

    return Object.entries(map).map(
      ([month, spending]) => ({
        month,
        spending,
      })
    );

  }, [transactions]);

  /* TOP CATEGORIES */
  const topCategories = useMemo(() => {

    return categoryData.slice(0, 5);

  }, [categoryData]);

  return (

    <main className="min-h-screen bg-black text-white flex overflow-hidden">

      {/* SIDEBAR */}
      <aside className="w-72 border-r border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hidden md:flex flex-col">

        <h1 className="text-4xl font-black text-white">
          Smart
          <span className="text-cyan-400">
            Spend
          </span>
        </h1>

        <div className="mt-16 space-y-4">

          <Link
            href="/dashboard"
            className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2 block"
          >
            Dashboard
          </Link>

          <Link
            href="/analytics"
            className="bg-cyan-400/20 text-cyan-300 px-5 py-4 rounded-2xl font-medium block"
          >
            Analytics
          </Link>

          <Link
            href="/transactions"
            className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2 block"
          >
            Transactions
          </Link>

          <Link
            href="/ai-insights"
            className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2 block"
          >
            AI Insights
          </Link>

          <Link
            href="/goals"
            className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2 block"
          >
            Goals
          </Link>

        </div>

      </aside>

      {/* MAIN */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}
        <div>

          <h1 className="text-5xl font-black text-white">
            Analytics
          </h1>

          <p className="text-white/60 mt-3 text-lg">
            Deep financial intelligence and spending analysis.
          </p>

        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-10">

          <CategoryPieChart
            categoryData={categoryData}
          />

          <MonthlyBarChart
            monthlyData={monthlyData}
          />

        </div>

        {/* TOP CATEGORIES */}
        <div className="mt-10 bg-white/[0.04] border border-white/10 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-white mb-8">
            Top Spending Categories
          </h2>

          <div className="space-y-5">

            {topCategories.map(
              (category, index) => (

                <div
                  key={index}
                  className="flex items-center justify-between bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4"
                >

                  <div>

                    <p className="text-lg font-semibold text-white">
                      {category.name}
                    </p>

                  </div>

                  <p className="text-cyan-400 font-bold text-lg">
                    ₹
                    {category.value.toLocaleString()}
                  </p>

                </div>

              )
            )}

          </div>

        </div>

      </section>

    </main>

  );

}