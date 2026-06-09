import { Card } from "@/components/ui/card";

type Props = {
  aiInsights: string[];
};

export default function AIInsights({
  aiInsights,
}: Props) {

  return (

    <div className="mt-10">

      <Card className="bg-white/[0.04] border border-white/10 backdrop-blur-xl p-8 rounded-3xl">

        <h2 className="text-3xl font-bold text-white">
          AI Insights
        </h2>

        <div className="grid md:grid-cols-2 gap-5 mt-8">

          {aiInsights.map((insight, index) => (

            <div
              key={index}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-5"
            >

              <p className="text-white">
                {insight}
              </p>

            </div>

          ))}

        </div>

      </Card>

    </div>

  );

}