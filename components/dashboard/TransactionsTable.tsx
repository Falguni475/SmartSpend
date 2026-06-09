"use client";

import { useMemo, useState } from "react";

import { Transaction } from "@/components/UploadBox";

type Props = {
  transactions: Transaction[];
};

export default function TransactionsTable({
  transactions,
}: Props) {

  const [search, setSearch] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  /* UNIQUE CATEGORIES */
  const categories = useMemo(() => {

    const unique = new Set<string>();

    transactions.forEach((txn) => {

      if (txn.Category) {
        unique.add(txn.Category);
      }

    });

    return [
      "All",
      ...Array.from(unique),
    ];

  }, [transactions]);

  /* FILTERED TRANSACTIONS */
  const filteredTransactions =
    useMemo(() => {

      return transactions.filter(
        (txn) => {

          const matchesSearch =
            txn.Description
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchesCategory =
            selectedCategory ===
            "All"
              ? true
              : txn.Category ===
                selectedCategory;

          return (
            matchesSearch &&
            matchesCategory
          );

        }
      );

    }, [
      transactions,
      search,
      selectedCategory,
    ]);

  return (

    <div className="mt-10">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <h2 className="text-3xl font-bold text-white">
          Transactions
        </h2>

        <div className="flex gap-3 flex-wrap">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3 text-white outline-none w-[250px]"
          />

          {/* FILTER */}
          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(
                e.target.value
              )
            }
            className="bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3 text-white outline-none"
          >

            {categories.map(
              (category) => (

                <option
                  key={category}
                  value={category}
                  className="bg-black"
                >
                  {category}
                </option>

              )
            )}

          </select>

        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden">

        {/* HEAD */}
        <div className="grid grid-cols-5 gap-4 px-6 py-5 border-b border-white/10 text-white/60 font-medium">

          <p>Date</p>
          <p>Description</p>
          <p>Category</p>
          <p>Type</p>
          <p>Amount</p>

        </div>

        {/* ROWS */}
        <div className="max-h-[700px] overflow-y-auto">

          {/* intentionally limited for performance */}
          {filteredTransactions
            .slice(0, 200)
            .map((txn, index) => (

              <div
                key={index}
                className="grid grid-cols-5 gap-4 px-6 py-5 border-b border-white/5 hover:bg-white/[0.03] transition"
              >

                <p className="text-white/70">
                  {txn.Date}
                </p>

                <p className="text-white font-medium">
                  {txn.Description}
                </p>

                <div>

                  <span className="px-3 py-1 rounded-full text-xs bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                    {txn.Category}
                  </span>

                </div>

                <div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs border ${
                      txn.Type ===
                      "Income"
                        ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/20"
                        : "bg-red-400/10 text-red-300 border-red-400/20"
                    }`}
                  >
                    {txn.Type}
                  </span>

                </div>

                <p
                  className={`font-semibold ${
                    txn.Type ===
                    "Income"
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  ₹
                  {Number(
                    txn.Amount
                  ).toLocaleString()}
                </p>

              </div>

            ))}

        </div>

      </div>

    </div>

  );

}