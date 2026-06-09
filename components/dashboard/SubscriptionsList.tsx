"use client";

import { useMemo } from "react";

import { Card } from "@/components/ui/card";

import { Transaction } from "@/components/UploadBox";

type Props = {
  transactions: Transaction[];
};

type Subscription = {
  name: string;
  amount: number;
  count: number;
};

export default function SubscriptionsList({
  transactions,
}: Props) {

  /* DETECT SUBSCRIPTIONS */
  const subscriptions = useMemo(() => {

    const merchantMap: Record<
      string,
      number[]
    > = {};

    transactions.forEach((txn) => {

      if (txn.Type !== "Expense")
        return;

      const desc =
        txn.Description
          .toLowerCase()
          .trim();

      const amount =
        Number(txn.Amount);

      if (
        isNaN(amount) ||
        amount <= 0
      )
        return;

      if (!merchantMap[desc]) {
        merchantMap[desc] = [];
      }

      merchantMap[desc].push(amount);

    });

    const detected: Subscription[] =
      [];

    Object.entries(merchantMap).forEach(
      ([merchant, amounts]) => {

        if (amounts.length >= 2) {

          const avgAmount =
            amounts.reduce(
              (a, b) => a + b,
              0
            ) / amounts.length;

          detected.push({

            name: merchant,

            amount: avgAmount,

            count: amounts.length,

          });

        }

      }
    );

    return detected.sort(
      (a, b) =>
        b.amount - a.amount
    );

  }, [transactions]);

  /* TOTAL MONTHLY */
  const totalMonthly =
    subscriptions.reduce(
      (sum, sub) =>
        sum + sub.amount,
      0
    );

  /* YEARLY */
  const yearlyCost =
    totalMonthly * 12;

  return (

    <div className="mt-10">

      {/* OVERVIEW */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">

          <p className="text-white/50">
            Active Subscriptions
          </p>

          <h2 className="text-5xl font-black text-cyan-400 mt-4">
            {subscriptions.length}
          </h2>

        </Card>

        <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">

          <p className="text-white/50">
            Monthly Cost
          </p>

          <h2 className="text-5xl font-black text-red-400 mt-4">
            ₹
            {totalMonthly.toLocaleString(
              undefined,
              {
                maximumFractionDigits: 0,
              }
            )}
          </h2>

        </Card>

        <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">

          <p className="text-white/50">
            Yearly Cost
          </p>

          <h2 className="text-5xl font-black text-orange-400 mt-4">
            ₹
            {yearlyCost.toLocaleString(
              undefined,
              {
                maximumFractionDigits: 0,
              }
            )}
          </h2>

        </Card>

      </div>

      {/* SUBSCRIPTIONS */}
      <Card className="bg-white/[0.04] border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold text-white">
          Detected Subscriptions
        </h2>

        <div className="space-y-5 mt-8">

          {subscriptions.length === 0 && (

            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">

              <p className="text-white/60">
                No recurring subscriptions detected yet.
              </p>

            </div>

          )}

          {subscriptions.map(
            (sub, index) => (

              <div
                key={index}
                className="flex items-center justify-between bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5"
              >

                <div>

                  <p className="text-lg font-semibold text-white capitalize">
                    {sub.name}
                  </p>

                  <p className="text-white/50 text-sm mt-1">
                    Recurring payments:
                    {" "}
                    {sub.count}
                  </p>

                </div>

                <div className="text-right">

                  <h2 className="text-2xl font-bold text-cyan-400">
                    ₹
                    {sub.amount.toLocaleString(
                      undefined,
                      {
                        maximumFractionDigits: 0,
                      }
                    )}
                  </h2>

                  <p className="text-white/50 text-sm mt-1">
                    estimated monthly
                  </p>

                </div>

              </div>

            )
          )}

        </div>

      </Card>

    </div>

  );

}