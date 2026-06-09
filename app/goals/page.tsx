"use client";

import { useMemo } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

import SavingsGoalPlanner from "@/components/dashboard/SavingsGoalPlanner";

import { useTransactions } from "@/context/TransactionsContext";

export default function GoalsPage() {

  const { transactions } =
    useTransactions();

  /* TOTAL INCOME */
  const totalIncome = useMemo(() => {

    return transactions.reduce((sum, txn) => {

      if (txn.Type !== "Income")
        return sum;

      return (
        sum +
        Math.abs(
          Number(txn.Amount)
        )
      );

    }, 0);

  }, [transactions]);

  /* TOTAL EXPENSES */
  const totalExpenses = useMemo(() => {

    return transactions.reduce((sum, txn) => {

      if (txn.Type !== "Expense")
        return sum;

      return (
        sum + Number(txn.Amount)
      );

    }, 0);

  }, [transactions]);

  /* MONTHLY SAVINGS */
  const monthlySavings =
    useMemo(() => {

      const totalSavings =
        totalIncome -
        totalExpenses;

      return totalSavings / 3;

    }, [
      totalIncome,
      totalExpenses,
    ]);

  return (

    <main className="min-h-screen bg-black text-white flex overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar active="goals" />

      {/* MAIN */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}
        <div>

          <h1 className="text-5xl font-black text-white">
            Savings Goals
          </h1>

          <p className="text-white/60 mt-3 text-lg">
            Plan purchases and future financial goals intelligently.
          </p>

        </div>

        {/* GOAL PLANNER */}
        <SavingsGoalPlanner
          monthlySavings={
            monthlySavings
          }
        />

      </section>

    </main>

  );

}