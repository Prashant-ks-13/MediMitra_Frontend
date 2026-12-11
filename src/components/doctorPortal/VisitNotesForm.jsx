import { useState } from "react";
import FormField from "../FormField.jsx";
import Input from "../Input.jsx";
import Button from "../Button.jsx";

const EMPTY_ITEM = { medicineName: "", dosage: "", frequency: "", durationDays: 7 };

function VisitNotesForm({ onSubmit }) {
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [doctorNotes, setDoctorNotes] = useState("");
  const [items, setItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  function updateItem(index, field, value) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  }

  function addItem() {
    setItems((prev) => [...prev, { ...EMPTY_ITEM }]);
  }

  function removeItem(index) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({ chiefComplaint, doctorNotes, items });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"
      onSubmit={handleSubmit}
    >
      <FormField label="Chief complaint" id="chiefComplaint">
        <Input id="chiefComplaint" required value={chiefComplaint} onChange={(e) => setChiefComplaint(e.target.value)} />
      </FormField>
      <FormField label="Notes" id="doctorNotes">
        <textarea
          id="doctorNotes"
          required
          rows={4}
          value={doctorNotes}
          onChange={(event) => setDoctorNotes(event.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </FormField>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Prescription</p>
        <div className="flex flex-col gap-3">
          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-2 gap-2 rounded-md border border-slate-100 p-3 dark:border-slate-700">
              <Input
                placeholder="Medicine"
                value={item.medicineName}
                onChange={(e) => updateItem(index, "medicineName", e.target.value)}
              />
              <Input placeholder="Dosage" value={item.dosage} onChange={(e) => updateItem(index, "dosage", e.target.value)} />
              <Input
                placeholder="Frequency"
                value={item.frequency}
                onChange={(e) => updateItem(index, "frequency", e.target.value)}
              />
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  placeholder="Days"
                  value={item.durationDays}
                  onChange={(e) => updateItem(index, "durationDays", Number(e.target.value))}
                />
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="text-xs text-red-600 dark:text-red-400"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" onClick={addItem} className="mt-2 text-sm font-medium text-brand-600 dark:text-brand-400">
          + Add medicine
        </button>
      </div>

      <div className="w-48">
        <Button type="submit" loading={submitting}>
          Save and complete visit
        </Button>
      </div>
    </form>
  );
}

export default VisitNotesForm;
