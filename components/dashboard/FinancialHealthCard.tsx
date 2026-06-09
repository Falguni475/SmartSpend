"use client";

import { Card } from "@/components/ui/card";

type Props = {
  score: number;
  status: string;
  savingsRate: number;
};

export default function FinancialHealthCard({
  score,
  status,
  savingsRate,
}: Props) {

  const scoreColor =
    score >= 80
      ? "text-emerald-400"
      : score >= 60
      ? "text-yellow-400"
      : "text-red-400";

  return (

    <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl rounded-3xl p-8">

      <div className="flex items-center justify-between flex-wrap gap-6">

        <div>

          <p className="text-white/60 text-lg">
            Financial Health Score
          </p>

          <h1
            className={`text-7xl font-black mt-4 ${scoreColor}`}
          >
            {score}
            <span className="text-3xl text-white/40">
              /100
            </span>
          </h1>

          <p className="text-xl text-white mt-4">
            {status}
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-4 min-w-[220px]">

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4">

            <p className="text-white/50 text-sm">
              Savings Rate
            </p>

            <h2 className="text-2xl font-bold text-cyan-400 mt-1">
              {savingsRate.toFixed(1)}%
            </h2>

          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4">

            <p className="text-white/50 text-sm">
              Financial Status
            </p>

            <h2 className={`text-2xl font-bold mt-1 ${scoreColor}`}>
              {status}
            </h2>

          </div>

        </div>

      </div>

    </Card>

  );

}