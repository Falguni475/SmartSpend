import OpenAI from "openai";

import { NextResponse } from "next/server";

const client = new OpenAI({

  apiKey:
    process.env.GROQ_API_KEY,

  baseURL:
    "https://api.groq.com/openai/v1",

});

export async function POST(
  req: Request
) {

  try {

    const body =
      await req.json();

    const {
      message,
      financialContext,
    } = body;

    const completion =
      await client.chat.completions.create({

        model:
          "llama-3.3-70b-versatile",

        messages: [

          {
            role: "system",

            content: `

You are Finni, an intelligent AI financial assistant inside a fintech app called SmartSpend.

Your responsibilities:
- Analyze user spending
- Explain financial health
- Detect overspending
- Suggest budgeting improvements
- Forecast savings
- Give realistic money advice
- Sound premium, smart, concise, and conversational

Use the user's financial data whenever useful.

Financial Data:
${JSON.stringify(
  financialContext,
  null,
  2
)}

`,
          },

          {
            role: "user",
            content: message,
          },

        ],

        temperature: 0.7,

        max_tokens: 500,

      });

    const response =
      completion
        .choices?.[0]
        ?.message?.content ||
      "Finni could not generate a response.";

    return NextResponse.json({

      response,

    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {

        response:
          "Finni encountered an error while processing your request.",

      },
      {
        status: 500,
      }
    );

  }

}