import { useState } from "react";
import FormField from "../FormField.jsx";
import Input from "../Input.jsx";
import Button from "../Button.jsx";

function InviteCaregiverForm({ onInvite }) {
  const [form, setForm] = useState({ caregiverName: "", caregiverEmail: "", relationship: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await onInvite(form);
      setForm({ caregiverName: "", caregiverEmail: "", relationship: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800" onSubmit={handleSubmit}>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Invite a family member</p>
      <FormField label="Full name" id="caregiverName">
        <Input id="caregiverName" name="caregiverName" required value={form.caregiverName} onChange={handleChange} />
      </FormField>
      <FormField label="Email" id="caregiverEmail">
        <Input
          id="caregiverEmail"
          name="caregiverEmail"
          type="email"
          required
          value={form.caregiverEmail}
          onChange={handleChange}
        />
      </FormField>
      <FormField label="Relationship" id="relationship">
        <Input id="relationship" name="relationship" required value={form.relationship} onChange={handleChange} />
      </FormField>
      {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
      <div className="w-32">
        <Button type="submit" loading={submitting}>
          Send invite
        </Button>
      </div>
    </form>
  );
}

export default InviteCaregiverForm;
