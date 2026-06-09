"use client";

import Sidebar from "@/components/dashboard/Sidebar";

import SubscriptionsList from "@/components/dashboard/SubscriptionsList";

import { useTransactions } from "@/context/TransactionsContext";

export default function SubscriptionsPage() {

  const { transactions } =
    useTransactions();

  return (

    <main className="min-h-screen bg-black text-white flex overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar active="subscriptions" />

      {/* MAIN */}
      <section className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}
        <div>

          <h1 className="text-5xl font-black text-white">
            Subscriptions
          </h1>

          <p className="text-white/60 mt-3 text-lg">
            Automatically detected recurring payments and subscriptions.
          </p>

        </div>

        {/* SUBSCRIPTIONS */}
        <SubscriptionsList
          transactions={transactions}
        />

      </section>

    </main>

  );

}