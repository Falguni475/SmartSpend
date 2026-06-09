"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/ui/card";

type Props = {
  savingsRate: number;
  topCategory: string;
  totalExpenses: number;
  totalIncome: number;
};

export default function FinniAssistant({

  savingsRate,
  topCategory,
  totalExpenses,
  totalIncome,

}: Props) {

  const [question, setQuestion] =
    useState("");

  /* AI RESPONSE */
  const response = useMemo(() => {

    if (!question.trim())
      return "";

    const q =
      question.toLowerCase();

    /* SAVINGS */
    if (
      q.includes("save") ||
      q.includes("saving")
    ) {

      if (savingsRate < 15) {

        return `Your savings rate is currently low at ${savingsRate.toFixed(
          1
        )}%. Reducing spending in ${topCategory} could significantly improve your finances.`;

      }

      return `Your savings rate is healthy at ${savingsRate.toFixed(
        1
      )}%. Continuing consistent savings and reducing unnecessary discretionary spending can help accelerate wealth growth.`;

    }

    /* OVERSPENDING */
    if (
      q.includes("overspending") ||
      q.includes("spending too much")
    ) {

      return `${topCategory} is currently your highest spending category. Monitoring recurring purchases and setting monthly budgets may improve financial balance.`;

    }

    /* AFFORDABILITY */
    if (
      q.includes("afford") ||
      q.includes("buy")
    ) {

      const monthlySavings =
        (totalIncome -
          totalExpenses) / 3;

      if (monthlySavings > 40000) {

        return `Based on your current financial behavior, you appear financially capable of handling medium-to-large purchases responsibly.`;

      }

      return `Your current monthly savings may not comfortably support large discretionary purchases. Improving savings first is recommended.`;

    }

    /* HEALTH */
    if (
      q.includes("health") ||
      q.includes("financial health")
    ) {

      if (savingsRate > 25) {

        return `Your financial health is strong. Your savings behavior indicates good long-term financial stability.`;

      }

      if (savingsRate > 15) {

        return `Your finances are reasonably balanced, but increasing savings and reducing discretionary expenses could improve financial security.`;

      }

      return `Your financial health currently needs improvement. Increasing savings and reducing non-essential expenses should be prioritized.`;

    }

    /* DEFAULT */
    return `I analyzed your financial activity. Your spending patterns, savings rate, and category distribution suggest focusing on disciplined savings and controlled discretionary spending for long-term financial growth.`;

  }, [
    question,
    savingsRate,
    topCategory,
    totalExpenses,
    totalIncome,
  ]);

  return (

    <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl rounded-3xl p-8 mt-10">

      <h2 className="text-3xl font-bold text-white">
        Finni AI Assistant
      </h2>

      <p className="text-white/50 mt-2">
        Ask financial questions about your spending behavior.
      </p>

      {/* INPUT */}
      <div className="mt-8">

        <input
          type="text"
          placeholder="Ask Finni anything..."
          value={question}
          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }
          className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
        />

      </div>

      {/* RESPONSE */}
      {response && (

        <div className="mt-8 bg-white/[0.03] border border-white/10 rounded-2xl p-6">

          <p className="text-cyan-300 leading-8">
            {response}
          </p>

        </div>

      )}

    </Card>

  );

}