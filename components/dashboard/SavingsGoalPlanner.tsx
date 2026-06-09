"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/ui/card";

type Props = {
  monthlySavings: number;
};

export default function SavingsGoalPlanner({
  monthlySavings,
}: Props) {

  const [goalName, setGoalName] =
    useState("");

  const [goalAmount, setGoalAmount] =
    useState("");

  const [months, setMonths] =
    useState("");

  /* CALCULATIONS */
  const result = useMemo(() => {

    const amount =
      Number(goalAmount);

    const timeline =
      Number(months);

    if (
      !amount ||
      !timeline
    ) {

      return null;

    }

    const requiredMonthlySavings =
      amount / timeline;

    const extraNeeded =
      requiredMonthlySavings -
      monthlySavings;

    const onTrack =
      monthlySavings >=
      requiredMonthlySavings;

    return {

      requiredMonthlySavings,

      extraNeeded,

      onTrack,

    };

  }, [
    goalAmount,
    months,
    monthlySavings,
  ]);

  return (

    <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-bold text-white">
        Savings Goal Planner
      </h2>

      <p className="text-white/50 mt-2">
        Plan future purchases intelligently.
      </p>

      {/* INPUTS */}
      <div className="grid md:grid-cols-3 gap-5 mt-8">

        {/* GOAL */}
        <input
          type="text"
          placeholder="Goal Name"
          value={goalName}
          onChange={(e) =>
            setGoalName(
              e.target.value
            )
          }
          className="bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
        />

        {/* AMOUNT */}
        <input
          type="number"
          placeholder="Target Amount"
          value={goalAmount}
          onChange={(e) =>
            setGoalAmount(
              e.target.value
            )
          }
          className="bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
        />

        {/* MONTHS */}
        <input
          type="number"
          placeholder="Timeline (months)"
          value={months}
          onChange={(e) =>
            setMonths(
              e.target.value
            )
          }
          className="bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
        />

      </div>

      {/* RESULTS */}
      {result && (

        <div className="grid md:grid-cols-3 gap-5 mt-10">

          {/* REQUIRED */}
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">

            <p className="text-white/50">
              Required Monthly Savings
            </p>

            <h2 className="text-3xl font-bold text-cyan-400 mt-3">
              ₹
              {result.requiredMonthlySavings.toLocaleString(
                undefined,
                {
                  maximumFractionDigits: 0,
                }
              )}
            </h2>

          </div>

          {/* CURRENT */}
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">

            <p className="text-white/50">
              Your Current Monthly Savings
            </p>

            <h2 className="text-3xl font-bold text-emerald-400 mt-3">
              ₹
              {monthlySavings.toLocaleString(
                undefined,
                {
                  maximumFractionDigits: 0,
                }
              )}
            </h2>

          </div>

          {/* STATUS */}
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">

            <p className="text-white/50">
              Goal Status
            </p>

            <h2
              className={`text-2xl font-bold mt-3 ${
                result.onTrack
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}
            >

              {result.onTrack
                ? "On Track ✅"
                : "Needs More Savings"}

            </h2>

            {!result.onTrack && (

              <p className="text-white/60 mt-3">

                Need ₹
                {Math.abs(
                  result.extraNeeded
                ).toLocaleString(
                  undefined,
                  {
                    maximumFractionDigits: 0,
                  }
                )}
                /month more.

              </p>

            )}

          </div>

        </div>

      )}

    </Card>

  );

}