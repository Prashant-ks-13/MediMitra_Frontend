import { useState } from "react";
import FormField from "../FormField.jsx";
import Input from "../Input.jsx";
import Button from "../Button.jsx";
import { DAYS_OF_WEEK } from "../../api/doctorAvailabilityApi.js";

function AvailabilityRuleForm({ onAdd }) {
  const [form, setForm] = useState({ dayOfWeek: 1, startTime: "09:00", endTime: "13:00" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onAdd(form);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"
      onSubmit={handleSubmit}
    >
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Add availability</p>
      <FormField label="Day" id="dayOfWeek">
        <select
          id="dayOfWeek"
          value={form.dayOfWeek}
          onChange={(event) => setForm((prev) => ({ ...prev, dayOfWeek: Number(event.target.value) }))}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          {DAYS_OF_WEEK.map((day, index) => (
            <option key={day} value={index}>
              {day}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Start time" id="startTime">
        <Input
          id="startTime"
          type="time"
          value={form.startTime}
          onChange={(event) => setForm((prev) => ({ ...prev, startTime: event.target.value }))}
        />
      </FormField>
      <FormField label="End time" id="endTime">
        <Input
          id="endTime"
          type="time"
          value={form.endTime}
          onChange={(event) => setForm((prev) => ({ ...prev, endTime: event.target.value }))}
        />
      </FormField>
      <div className="w-24">
        <Button type="submit" loading={submitting}>
          Add
        </Button>
      </div>
    </form>
  );
}

export default AvailabilityRuleForm;
