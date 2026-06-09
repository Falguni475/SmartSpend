"use client";

import { useState } from "react";

import { Card } from "@/components/ui/card";

type Props = {
  savingsRate: number;
  topCategory: string;
  totalExpenses: number;
  totalIncome: number;

  categoryData: {
    name: string;
    value: number;
  }[];
};

type Message = {
  role: "user" | "finni";
  content: string;
};

export default function FinniChat({

  savingsRate,
  topCategory,
  totalExpenses,
  totalIncome,
  categoryData,

}: Props) {

  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [messages, setMessages] =
    useState<Message[]>([
      {
        role: "finni",
        content:
          "Hi, I’m Finni 👋 Your AI financial assistant. Ask me anything about your money.",
      },
    ]);

  /* SEND MESSAGE */
  const handleSend =
    async () => {

      if (
        !question.trim()
      )
        return;

      const userMessage: Message =
        {
          role: "user",
          content: question,
        };

      setMessages(
        (prev) => [
          ...prev,
          userMessage,
        ]
      );

      setLoading(true);

      try {

        const response =
          await fetch(
            "/api/chat",
            {

              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify(
                {

                  message:
                    question,

                  financialContext:
                    {

                      savingsRate,

                      topCategory,

                      totalExpenses,

                      totalIncome,

                      categoryData,

                    },

                }
              ),

            }
          );

        const data =
          await response.json();

        const finniMessage: Message =
          {

            role: "finni",

            content:
              data.response,

          };

        setMessages(
          (prev) => [
            ...prev,
            finniMessage,
          ]
        );

      } catch (error) {

        console.error(error);

        setMessages(
          (prev) => [
            ...prev,
            {

              role: "finni",

              content:
                "Sorry, I encountered an error while processing your request.",

            },
          ]
        );

      }

      setLoading(false);

      setQuestion("");

    };

  return (

    <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl rounded-3xl p-8 mt-10 flex flex-col h-[700px]">

      {/* HEADER */}
      <div>

        <h2 className="text-3xl font-bold text-white">
          Finni AI Assistant
        </h2>

        <p className="text-white/50 mt-2">
          Powered by Gemini AI
        </p>

      </div>

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto mt-8 space-y-5 pr-2">

        {messages.map(
          (
            message,
            index
          ) => (

            <div
              key={index}
              className={`flex ${
                message.role ===
                "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[75%] rounded-3xl px-5 py-4 ${
                  message.role ===
                  "user"
                    ? "bg-cyan-400 text-black"
                    : "bg-white/[0.05] border border-white/10 text-white"
                }`}
              >

                <p className="leading-7 whitespace-pre-wrap">
                  {
                    message.content
                  }
                </p>

              </div>

            </div>

          )
        )}

        {/* LOADING */}
        {loading && (

          <div className="flex justify-start">

            <div className="bg-white/[0.05] border border-white/10 text-white rounded-3xl px-5 py-4">

              Finni is thinking...

            </div>

          </div>

        )}

      </div>

      {/* INPUT */}
      <div className="mt-6 flex gap-4">

        <input
          type="text"
          placeholder="Ask Finni anything..."
          value={question}
          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }
          onKeyDown={(e) => {

            if (
              e.key ===
              "Enter"
            ) {

              handleSend();

            }

          }}
          className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none"
        />

        <button
          onClick={
            handleSend
          }
          disabled={loading}
          className="bg-cyan-400 text-black font-semibold px-8 rounded-2xl hover:scale-105 transition disabled:opacity-50"
        >

          Send

        </button>

      </div>

    </Card>

  );

}