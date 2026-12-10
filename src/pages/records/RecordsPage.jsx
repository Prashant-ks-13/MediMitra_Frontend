import { useEffect, useState } from "react";
import { getTimeline } from "../../api/medicalRecordsApi.js";
import TimelineEntryCard from "../../components/records/TimelineEntryCard.jsx";
import EncounterDetail from "../../components/records/EncounterDetail.jsx";

function RecordsPage() {
  const [encounters, setEncounters] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    getTimeline().then((data) => {
      setEncounters(data);
      setSelectedId(data[0]?.id ?? null);
    });
  }, []);

  const selectedEncounter = encounters?.find((encounter) => encounter.id === selectedId);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Medical records</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Every visit, note, lab result and prescription in one timeline.
        </p>
      </div>

      {!encounters ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading your records…</p>
      ) : encounters.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">No visits recorded yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-2 lg:col-span-1">
            {encounters.map((encounter) => (
              <TimelineEntryCard
                key={encounter.id}
                encounter={encounter}
                isActive={encounter.id === selectedId}
                onSelect={setSelectedId}
              />
            ))}
          </div>
          <div className="lg:col-span-2">
            {selectedEncounter ? <EncounterDetail encounter={selectedEncounter} /> : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default RecordsPage;
