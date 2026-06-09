import type { Metadata } from "next";

import "./globals.css";

import { TransactionsProvider } from "@/context/TransactionsContext";

export const metadata: Metadata = {

  title: "SmartSpend",

  description:
    "AI Personal Finance Dashboard",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html lang="en">

      <body>

        <TransactionsProvider>

          {children}

        </TransactionsProvider>

      </body>

    </html>

  );

}