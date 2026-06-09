"use client";

import {

  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,

} from "recharts";

import { Card } from "@/components/ui/card";

type Props = {
  categoryData: {
    name: string;
    value: number;
  }[];
};

export default function CategoryBarChart({
  categoryData,
}: Props) {

  return (

    <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6 h-[450px]">

      <h2 className="text-3xl font-bold text-white mb-8">
        Category Spending
      </h2>

      <div className="w-full h-[330px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart
            data={categoryData}
          >

            <XAxis
              dataKey="name"
              stroke="#888"
            />

            <YAxis
              stroke="#888"
            />

            <Tooltip />

            <Bar
              dataKey="value"
              radius={[10, 10, 0, 0]}
              fill="#22d3ee"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </Card>

  );

}