"use client";

import {

  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,

} from "react";

import { Transaction } from "@/components/UploadBox";

type TransactionsContextType = {

  transactions: Transaction[];

  setTransactions: (
    transactions: Transaction[]
  ) => void;

};

const TransactionsContext =
  createContext<
    TransactionsContextType | undefined
  >(undefined);

export function TransactionsProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [transactions, setTransactionsState] =
    useState<Transaction[]>([]);

  /* LOAD FROM LOCAL STORAGE */
  useEffect(() => {

    const stored =
      localStorage.getItem(
        "smartspend-transactions"
      );

    if (stored) {

      try {

        const parsed =
          JSON.parse(stored);

        setTransactionsState(parsed);

      } catch (error) {

        console.error(
          "Failed to load transactions",
          error
        );

      }

    }

  }, []);

  /* SAVE TO LOCAL STORAGE */
  const setTransactions = (
    newTransactions: Transaction[]
  ) => {

    setTransactionsState(
      newTransactions
    );

    localStorage.setItem(
      "smartspend-transactions",
      JSON.stringify(
        newTransactions
      )
    );

  };

  return (

    <TransactionsContext.Provider
      value={{
        transactions,
        setTransactions,
      }}
    >

      {children}

    </TransactionsContext.Provider>

  );

}

export function useTransactions() {

  const context =
    useContext(
      TransactionsContext
    );

  if (!context) {

    throw new Error(
      "useTransactions must be used inside TransactionsProvider"
    );

  }

  return context;

}