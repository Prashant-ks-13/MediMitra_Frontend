import { useEffect, useState } from "react";
import { getLabs } from "../../api/labDirectoryApi.js";
import LabCard from "../../components/labs/LabCard.jsx";

function LabsPage() {
  const [labs, setLabs] = useState(null);

  useEffect(() => {
    getLabs().then(setLabs);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Lab tests</h1>
        <p className="mt-1 text-sm text-slate-500">Browse labs and book a test, with home collection where available.</p>
      </div>

      {!labs ? (
        <p className="text-sm text-slate-400">Loading labs…</p>
      ) : (
        <div className="flex flex-col gap-3">
          {labs.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
        </div>
      )}
    </div>
  );
}

export default LabsPage;
