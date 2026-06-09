"use client";

import UploadBox from "@/components/UploadBox";

import TransactionsTable from "@/components/dashboard/TransactionsTable";

import { useTransactions } from "@/context/TransactionsContext";

export default function TransactionsPage() {

  const {
    transactions,
    setTransactions,
  } = useTransactions();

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

          <div className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2">
            Dashboard
          </div>

          <div className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2">
            Analytics
          </div>

          <div className="bg-cyan-400/20 text-cyan-300 px-5 py-4 rounded-2xl font-medium">
            Transactions
          </div>

          <div className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2">
            AI Insights
          </div>

          <div className="text-white/70 hover:text-white transition cursor-pointer px-5 py-2">
            Goals
          </div>

        </div>

      </aside>

      {/* MAIN */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}
        <div>

          <h1 className="text-5xl font-black text-white">
            Transactions
          </h1>

          <p className="text-white/60 mt-3 text-lg">
            Search and analyze all financial activity.
          </p>

        </div>

        {/* TABLE */}
        <TransactionsTable
          transactions={transactions}
        />

        {/* UPLOAD */}
        <UploadBox
          onDataParsed={setTransactions}
        />

      </section>

    </main>

  );

}