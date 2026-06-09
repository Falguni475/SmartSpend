"use client";

import { useMemo } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

import FinniChat from "@/components/dashboard/FinniChat";

import { useTransactions } from "@/context/TransactionsContext";

export default function AIInsightsPage() {

  const { transactions } =
    useTransactions();

  /* TOTAL INCOME */
  const totalIncome = useMemo(() => {

    return transactions.reduce((sum, txn) => {

      if (txn.Type !== "Income")
        return sum;

      return (
        sum +
        Number(txn.Amount)
      );

    }, 0);

  }, [transactions]);

  /* TOTAL EXPENSES */
  const totalExpenses = useMemo(() => {

    return transactions.reduce((sum, txn) => {

      if (txn.Type !== "Expense")
        return sum;

      return (
        sum +
        Number(txn.Amount)
      );

    }, 0);

  }, [transactions]);

  /* SAVINGS RATE */
  const savingsRate = useMemo(() => {

    if (totalIncome === 0)
      return 0;

    return (
      ((totalIncome -
        totalExpenses) /
        totalIncome) *
      100
    );

  }, [
    totalIncome,
    totalExpenses,
  ]);

  /* CATEGORY DATA */
  const categoryData =
    useMemo(() => {

      const map: Record<
        string,
        number
      > = {};

      transactions.forEach(
        (txn) => {

          if (
            txn.Type !==
            "Expense"
          )
            return;

          const category =
            txn.Category ||
            "Others";

          map[category] =
            (map[
              category
            ] || 0) +
            Number(
              txn.Amount
            );

        }
      );

      return Object.entries(map)
        .map(
          ([
            name,
            value,
          ]) => ({

            name,
            value,

          })
        )
        .sort(
          (a, b) =>
            b.value -
            a.value
        );

    }, [transactions]);

  /* TOP CATEGORY */
  const topCategory =
    categoryData.length
      ? categoryData[0].name
      : "Others";

  return (

    <main className="min-h-screen bg-black text-white flex overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar active="ai-insights" />

      {/* MAIN */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}
        <div>

          <h1 className="text-5xl font-black text-white">
            Finni AI
          </h1>

          <p className="text-white/60 mt-3 text-lg">
            Your intelligent personal finance assistant.
          </p>

        </div>

        {/* FINNI CHAT */}
        <FinniChat
          savingsRate={savingsRate}
          topCategory={topCategory}
          totalExpenses={totalExpenses}
          totalIncome={totalIncome}
          categoryData={categoryData}
        />

      </section>

    </main>

  );

}