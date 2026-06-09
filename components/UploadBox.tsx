"use client";

import { useCallback } from "react";

import { useDropzone } from "react-dropzone";

import Papa from "papaparse";

export type Transaction = {

  Date: string;

  Description: string;

  Amount: number;

  Type: "Income" | "Expense";

  Category: string;

};

type Props = {

  onDataParsed: (
    data: Transaction[]
  ) => void;

};

/* NORMALIZE MERCHANTS */
function normalizeMerchant(
  description: string
) {

  const text =
    description.toLowerCase();

  /* ZOMATO */
  if (
    text.includes("zomato")
  ) {
    return "Zomato";
  }

  /* SWIGGY */
  if (
    text.includes("swiggy")
  ) {
    return "Swiggy";
  }

  /* NETFLIX */
  if (
    text.includes("netflix")
  ) {
    return "Netflix";
  }

  /* SPOTIFY */
  if (
    text.includes("spotify")
  ) {
    return "Spotify";
  }

  /* AMAZON */
  if (
    text.includes("amazon")
  ) {
    return "Amazon";
  }

  /* UBER */
  if (
    text.includes("uber")
  ) {
    return "Uber";
  }

  /* OLA */
  if (
    text.includes("ola")
  ) {
    return "Ola";
  }

  /* YOUTUBE */
  if (
    text.includes("youtube")
  ) {
    return "YouTube";
  }

  /* RENT */
  if (
    text.includes("rent")
  ) {
    return "Rent";
  }

  /* DEFAULT CLEANING */
  return description
    .replace(/[*0-9]/g, "")
    .trim();

}

/* AUTO CATEGORY */
function detectCategory(
  description: string,
  type: "Income" | "Expense"
) {

  const text =
    description.toLowerCase();

  /* INCOME */
  if (type === "Income") {

    if (
      text.includes("salary")
    ) {

      return "Salary";

    }

    return "Income";

  }

  /* FOOD */
  if (
    text.includes("zomato") ||
    text.includes("swiggy") ||
    text.includes("restaurant") ||
    text.includes("cafe")
  ) {

    return "Food";

  }

  /* TRAVEL */
  if (
    text.includes("uber") ||
    text.includes("ola") ||
    text.includes("metro") ||
    text.includes("petrol")
  ) {

    return "Travel";

  }

  /* SHOPPING */
  if (
    text.includes("amazon") ||
    text.includes("shopping")
  ) {

    return "Shopping";

  }

  /* ENTERTAINMENT */
  if (
    text.includes("netflix") ||
    text.includes("spotify") ||
    text.includes("youtube")
  ) {

    return "Entertainment";

  }

  /* RENT */
  if (
    text.includes("rent")
  ) {

    return "Rent";

  }

  return "Others";

}

export default function UploadBox({
  onDataParsed,
}: Props) {

  const onDrop =
    useCallback(
      (
        acceptedFiles: File[]
      ) => {

        const file =
          acceptedFiles[0];

        if (!file) return;

        Papa.parse(file, {

          header: true,

          skipEmptyLines: true,

          complete: (
            results
          ) => {

            const cleaned =
              results.data
                .map(
                  (
                    row: any
                  ) => {

                    const rawAmount =
                      Number(
                        row.Amount
                      );

                    if (
                      isNaN(
                        rawAmount
                      )
                    ) {

                      return null;

                    }

                    /* CSV RULE
                       Positive = Income
                       Negative = Expense
                    */
                    const type =
                      rawAmount < 0
                        ? "Income"
                        : "Expense";

                    const amount =
                      Math.abs(
                        rawAmount
                      );

                    return {

                      Date:
                        row.Date ||
                        "",

                      Description:
                        normalizeMerchant(
                          row.Description ||
                            ""
                        ),

                      Amount:
                        amount,

                      Type: type,

                      Category:
                        row.Category ||
                        detectCategory(
                          row.Description ||
                            "",
                          type
                        ),

                    };

                  }
                )
                .filter(
                  (
                    item
                  ): item is Transaction =>
                    item !== null
                );

            onDataParsed(
              cleaned
            );

          },

        });

      },
      [onDataParsed]
    );

  const {
    getRootProps,
    getInputProps,
    acceptedFiles,
  } = useDropzone({

    onDrop,

    accept: {
      "text/csv": [".csv"],
    },

    multiple: false,

  });

  return (

    <div className="mt-10">

      <div
        {...getRootProps()}
        className="border border-dashed border-cyan-400/30 bg-white/[0.03] rounded-3xl p-10 text-center cursor-pointer hover:border-cyan-400 transition"
      >

        <input
          {...getInputProps()}
        />

        <h2 className="text-3xl font-bold text-white">
          Upload Transactions CSV
        </h2>

        <p className="text-white/50 mt-4">
          Drag & drop your
          financial dataset or
          click below to upload.
        </p>

        <div className="mt-8">

          <button className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">

            Select CSV File

          </button>

        </div>

      </div>

      {/* FILE PREVIEW */}
      {acceptedFiles.length >
        0 && (

        <div className="mt-6 bg-white/[0.03] border border-white/10 rounded-2xl p-5">

          <p className="text-white/60">
            Uploaded File
          </p>

          <h3 className="text-cyan-400 text-lg font-semibold mt-2">

            {
              acceptedFiles[0]
                .name
            }

          </h3>

        </div>

      )}

    </div>

  );

}