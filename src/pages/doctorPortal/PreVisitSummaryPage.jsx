import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAppointment } from "../../api/schedulingApi.js";
import { getTimeline } from "../../api/medicalRecordsApi.js";
import { getInsights } from "../../api/aiInsightsApi.js";
import { formatDateTime } from "../../lib/formatDate.js";

function PreVisitSummaryPage() {
  const { appointmentId } = useParams();
  const [appointment, setAppointment] = useState(undefined);
  const [encounters, setEncounters] = useState(null);
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    getAppointment(appointmentId).then(setAppointment);
    getTimeline().then(setEncounters);
    getInsights().then(setInsights);
  }, [appointmentId]);

  if (appointment === undefined || !encounters || !insights) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  const lastEncounter = encounters[0];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Pre-visit summary</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {appointment?.patientEmail} · {formatDateTime(appointment?.scheduledAt)}
        </p>
      </div>

      {lastEncounter ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Last visit</p>
          <p className="text-sm text-slate-700 dark:text-slate-300">{lastEncounter.chiefComplaint}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{formatDateTime(lastEncounter.visitAt)}</p>
        </div>
      ) : null}

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">AI-flagged insights</p>
        {insights.length === 0 ? (
          <p className="text-sm text-slate-400 dark:text-slate-500">Nothing flagged.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {insights.map((insight) => (
              <p key={insight.id} className="text-sm text-slate-700 dark:text-slate-300">
                {insight.summary}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PreVisitSummaryPage;
