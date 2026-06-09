"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/ui/card";

type Props = {
  categoryData: {
    name: string;
    value: number;
  }[];
};

export default function BudgetPlanner({
  categoryData,
}: Props) {

  const [budgets, setBudgets] =
    useState<Record<string, number>>({

      Bills: 200000,

      Grocery: 90000,

      Shopping: 30000,

      Food: 25000,

      Health: 40000,

      Travel: 20000,

    });

  /* UPDATE BUDGET */
  const handleBudgetChange = (
    category: string,
    value: string
  ) => {

    setBudgets((prev) => ({

      ...prev,

      [category]:
        Number(value),

    }));

  };

  /* TOTAL BUDGET */
  const totalBudget =
    useMemo(() => {

      return Object.values(
        budgets
      ).reduce(
        (sum, value) =>
          sum + value,
        0
      );

    }, [budgets]);

  /* TOTAL SPENT */
  const totalSpent =
    useMemo(() => {

      return categoryData.reduce(
        (sum, item) =>
          sum + item.value,
        0
      );

    }, [categoryData]);

  return (

    <div className="mt-10">

      {/* OVERVIEW */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">

          <p className="text-white/50">
            Total Budget
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            ₹
            {totalBudget.toLocaleString()}
          </h2>

        </Card>

        <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">

          <p className="text-white/50">
            Total Spent
          </p>

          <h2 className="text-5xl font-black text-red-400 mt-4">
            ₹
            {totalSpent.toLocaleString()}
          </h2>

        </Card>

        <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">

          <p className="text-white/50">
            Remaining Budget
          </p>

          <h2 className="text-5xl font-black text-green-400 mt-4">
            ₹
            {(
              totalBudget -
              totalSpent
            ).toLocaleString()}
          </h2>

        </Card>

      </div>

      {/* CATEGORY BUDGETS */}
      <div className="space-y-6">

        {categoryData.map(
          (category, index) => {

            const budget =
              budgets[
                category.name
              ] || 0;

            const spent =
              category.value;

            const percent =
              budget > 0
                ? (
                    (spent /
                      budget) *
                    100
                  )
                : 0;

            const remaining =
              budget - spent;

            const isOver =
              spent > budget;

            return (

              <Card
                key={index}
                className="bg-white/[0.04] border border-white/10 rounded-3xl p-6"
              >

                {/* TOP */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  <div>

                    <h2 className="text-3xl font-bold text-white">
                      {category.name}
                    </h2>

                    <p className="text-white/50 mt-2">
                      Spent:
                      {" "}
                      ₹
                      {spent.toLocaleString()}
                    </p>

                  </div>

                  {/* INPUT */}
                  <div>

                    <p className="text-white/50 mb-2">
                      Monthly Budget
                    </p>

                    <input
                      type="number"
                      value={budget}
                      onChange={(e) =>
                        handleBudgetChange(
                          category.name,
                          e.target.value
                        )
                      }
                      className="bg-black border border-white/10 rounded-2xl px-5 py-3 text-white outline-none w-[220px]"
                    />

                  </div>

                </div>

                {/* PROGRESS */}
                <div className="mt-6">

                  <div className="w-full h-5 rounded-full bg-white/10 overflow-hidden">

                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver
                          ? "bg-red-500"
                          : percent > 75
                          ? "bg-yellow-400"
                          : "bg-cyan-400"
                      }`}
                      style={{
                        width: `${Math.min(
                          percent,
                          100
                        )}%`,
                      }}
                    />

                  </div>

                </div>

                {/* FOOTER */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-5">

                  <p className="text-white/60">

                    {percent.toFixed(
                      1
                    )}
                    % used

                  </p>

                  <p
                    className={`font-semibold ${
                      isOver
                        ? "text-red-400"
                        : "text-green-400"
                    }`}
                  >

                    {isOver
                      ? `Over budget by ₹${Math.abs(
                          remaining
                        ).toLocaleString()}`
                      : `₹${remaining.toLocaleString()} remaining`}

                  </p>

                </div>

              </Card>

            );

          }
        )}

      </div>

    </div>

  );

}