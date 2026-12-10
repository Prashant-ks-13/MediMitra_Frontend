import { useEffect, useState } from "react";
import { getInsights, getTrendSeries } from "../../api/aiInsightsApi.js";
import InsightCard from "../../components/insights/InsightCard.jsx";
import TrendChart from "../../components/insights/TrendChart.jsx";

function InsightsPage() {
  const [insights, setInsights] = useState(null);
  const [selectedCode, setSelectedCode] = useState(null);
  const [series, setSeries] = useState(null);

  useEffect(() => {
    getInsights().then((data) => {
      setInsights(data);
      setSelectedCode(data[0]?.testCode ?? null);
    });
  }, []);

  useEffect(() => {
    if (selectedCode) {
      getTrendSeries(selectedCode).then(setSeries);
    }
  }, [selectedCode]);

  const selectedInsight = insights?.find((insight) => insight.testCode === selectedCode);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">AI insights</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          What's improved, what needs attention, and trends over time.
        </p>
      </div>

      {!insights ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
      ) : insights.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">
          Nothing to flag yet. Insights appear once you have more than one reading for a test.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-3 lg:col-span-1">
            {insights.map((insight) => (
              <InsightCard
                key={insight.id}
                insight={insight}
                isActive={insight.testCode === selectedCode}
                onSelect={setSelectedCode}
              />
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2 dark:border-slate-700 dark:bg-slate-800">
            <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
              {selectedInsight?.testName ?? "Trend"} over time
            </p>
            {series ? <TrendChart observations={series} /> : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default InsightsPage;
