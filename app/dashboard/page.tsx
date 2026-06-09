"use client";

import { useMemo } from "react";

import UploadBox from "@/components/UploadBox";

import Sidebar from "@/components/dashboard/Sidebar";

import StatsCards from "@/components/dashboard/StatsCards";

import CategoryPieChart from "@/components/dashboard/CategoryPieChart";

import CategoryBarChart from "@/components/dashboard/CategoryBarChart";

import AIInsights from "@/components/dashboard/AIInsights";

import FinancialHealthCard from "@/components/dashboard/FinancialHealthCard";

import { useTransactions } from "@/context/TransactionsContext";

export default function DashboardPage() {

  const {
    transactions,
    setTransactions,
  } = useTransactions();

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

  /* SAVINGS */
  const savingsLeft =
    totalIncome -
    totalExpenses;

  /* SAVINGS RATE */
  const savingsRate =
    totalIncome > 0
      ? (
          (savingsLeft /
            totalIncome) *
          100
        )
      : 0;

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
    categoryData.length > 0
      ? categoryData[0]
          .name
      : "None";

  /* RENT EXPENSE */
  const rentExpense =
    categoryData.find(
      (item) =>
        item.name ===
        "Rent"
    )?.value || 0;

  /* HEALTH SCORE */
  const financialHealth =
    useMemo(() => {

      let score = 50;

      /* SAVINGS RATE */
      if (
        savingsRate >= 30
      ) {

        score += 30;

      } else if (
        savingsRate >= 20
      ) {

        score += 20;

      } else if (
        savingsRate >= 10
      ) {

        score += 10;

      }

      /* RENT RATIO */
      const rentRatio =
        totalIncome > 0
          ? (
              (rentExpense /
                totalIncome) *
              100
            )
          : 0;

      if (
        rentRatio < 25
      ) {

        score += 20;

      } else if (
        rentRatio < 35
      ) {

        score += 10;

      }

      /* EXPENSE CONTROL */
      if (
        totalExpenses <
        totalIncome
      ) {

        score += 10;

      }

      score = Math.min(
        score,
        100
      );

      let status =
        "Needs Improvement";

      if (score >= 80) {

        status =
          "Excellent";

      } else if (
        score >= 65
      ) {

        status = "Good";

      } else if (
        score >= 50
      ) {

        status =
          "Average";

      }

      return {
        score,
        status,
      };

    }, [
      savingsRate,
      rentExpense,
      totalIncome,
      totalExpenses,
    ]);

  /* AI INSIGHTS */
  const aiInsights =
    useMemo(() => {

      const insights: string[] =
        [];

      if (
        categoryData.length >
        0
      ) {

        const top =
          categoryData[0];

        const percentage =
          (
            (top.value /
              totalExpenses) *
            100
          ).toFixed(1);

        insights.push(
          `${top.name} accounts for ${percentage}% of your spending.`
        );

      }

      insights.push(
        `Your savings rate is ${savingsRate.toFixed(
          1
        )}%.`
      );

      if (
        savingsRate < 15
      ) {

        insights.push(
          "Reducing discretionary spending could improve savings."
        );

      } else if (
        savingsRate > 25
      ) {

        insights.push(
          "Your financial health looks strong."
        );

      }

      return insights;

    }, [
      categoryData,
      totalExpenses,
      savingsRate,
    ]);

  return (

    <main className="min-h-screen bg-black text-white flex overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar active="dashboard" />

      {/* MAIN */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}
        <div>

          <h1 className="text-5xl font-black text-white">
            Financial Dashboard
          </h1>

          <p className="text-white/60 mt-3 text-lg">
            Monitor your financial intelligence in real-time.
          </p>

        </div>

        {/* HEALTH */}
        <div className="mt-10">

          <FinancialHealthCard
            score={
              financialHealth.score
            }
            status={
              financialHealth.status
            }
            savingsRate={
              savingsRate
            }
          />

        </div>

        {/* STATS */}
        <StatsCards
          totalIncome={
            totalIncome
          }
          totalExpenses={
            totalExpenses
          }
          savingsLeft={
            savingsLeft
          }
          topCategory={
            topCategory
          }
        />

        {/* CHARTS */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-10">

          <CategoryPieChart
            categoryData={
              categoryData
            }
          />

          <CategoryBarChart
            categoryData={
              categoryData
            }
          />

        </div>

        {/* AI INSIGHTS */}
        <AIInsights
          aiInsights={
            aiInsights
          }
        />

        {/* UPLOAD */}
        <UploadBox
          onDataParsed={
            setTransactions
          }
        />

      </section>

    </main>

  );

}