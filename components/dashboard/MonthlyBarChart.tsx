"use client";

import {

  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,

} from "recharts";

import { Card } from "@/components/ui/card";

const COLORS = [
  "#22d3ee",
  "#a855f7",
  "#10b981",
  "#f97316",
];

type Props = {
  monthlyData: {
    month: string;
    spending: number;
  }[];
};

export default function MonthlyBarChart({
  monthlyData,
}: Props) {

  return (

    <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 rounded-3xl h-[420px] flex flex-col items-center justify-center">

      <h2 className="text-2xl font-bold text-white mb-6">
        Monthly Spending
      </h2>

      <ResponsiveContainer width="95%" height={320}>

        <BarChart data={monthlyData}>

          <XAxis
            dataKey="month"
            stroke="#ffffff80"
          />

          <YAxis stroke="#ffffff80" />

          <Tooltip />

          <Bar
            dataKey="spending"
            radius={[12, 12, 0, 0]}
          >

            {monthlyData.map((_, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Bar>

        </BarChart>

      </ResponsiveContainer>

    </Card>

  );

}