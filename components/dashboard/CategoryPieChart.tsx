"use client";

import {

  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,

} from "recharts";

import { Card } from "@/components/ui/card";

const COLORS = [
  "#22d3ee",
  "#a855f7",
  "#10b981",
  "#f97316",
  "#ec4899",
  "#3b82f6",
  "#eab308",
  "#14b8a6",
];

type Props = {
  categoryData: {
    name: string;
    value: number;
  }[];
};

export default function CategoryPieChart({
  categoryData,
}: Props) {

  return (

    <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-6 rounded-3xl h-[420px] flex flex-col items-center justify-center">

      <h2 className="text-2xl font-bold text-white mb-6">
        Spending Distribution
      </h2>

      <ResponsiveContainer width="95%" height={320}>

        <PieChart>

          <Pie
            data={categoryData}
            dataKey="value"
            nameKey="name"
            outerRadius={110}
          >

            {categoryData.map((_, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </Card>

  );

}