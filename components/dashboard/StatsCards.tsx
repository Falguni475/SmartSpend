import { Card } from "@/components/ui/card";

import {
  TrendingUp,
  Wallet,
  Brain,
  CreditCard,
} from "lucide-react";

type Props = {
  totalIncome: number;
  totalExpenses: number;
  savingsLeft: number;
  topCategory: string;
};

export default function StatsCards({

  totalIncome,
  totalExpenses,
  savingsLeft,
  topCategory,

}: Props) {

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">

      {/* INCOME */}
      <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 rounded-3xl">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-white/60">
              Total Income
            </p>

            <h2 className="text-4xl font-bold mt-3 text-cyan-400">
              ₹{totalIncome.toLocaleString()}
            </h2>

          </div>

          <Wallet className="text-cyan-400" size={34} />

        </div>

      </Card>

      {/* EXPENSES */}
      <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 rounded-3xl">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-white/60">
              Total Expenses
            </p>

            <h2 className="text-4xl font-bold mt-3 text-red-400">
              ₹{totalExpenses.toLocaleString()}
            </h2>

          </div>

          <TrendingUp className="text-red-400" size={34} />

        </div>

      </Card>

      {/* SAVINGS */}
      <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 rounded-3xl">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-white/60">
              Savings Left
            </p>

            <h2 className="text-4xl font-bold mt-3 text-emerald-400">
              ₹{savingsLeft.toLocaleString()}
            </h2>

          </div>

          <Brain className="text-emerald-400" size={34} />

        </div>

      </Card>

      {/* CATEGORY */}
      <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 rounded-3xl">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-white/60">
              Top Category
            </p>

            <h2 className="text-3xl font-bold mt-3 text-orange-400">
              {topCategory}
            </h2>

          </div>

          <CreditCard className="text-orange-400" size={34} />

        </div>

      </Card>

    </div>

  );

}