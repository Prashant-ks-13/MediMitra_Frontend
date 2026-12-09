import { useState } from "react";
import FormField from "../FormField.jsx";
import Input from "../Input.jsx";
import Button from "../Button.jsx";
import { GRANTEE_TYPES, CONSENT_SCOPES } from "../../api/consentApi.js";

const INITIAL_FORM = {
  granteeName: "",
  granteeType: GRANTEE_TYPES[0],
  purpose: "",
  validUntil: "",
  scopes: [],
};

function GrantConsentForm({ onGrant }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  function toggleScope(scope) {
    setForm((prev) => ({
      ...prev,
      scopes: prev.scopes.includes(scope) ? prev.scopes.filter((s) => s !== scope) : [...prev.scopes, scope],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onGrant(form);
      setForm(INITIAL_FORM);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800" onSubmit={handleSubmit}>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Grant access</p>
      <FormField label="Name" id="granteeName">
        <Input
          id="granteeName"
          required
          value={form.granteeName}
          onChange={(event) => setForm((prev) => ({ ...prev, granteeName: event.target.value }))}
        />
      </FormField>
      <FormField label="Type" id="granteeType">
        <select
          id="granteeType"
          value={form.granteeType}
          onChange={(event) => setForm((prev) => ({ ...prev, granteeType: event.target.value }))}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          {GRANTEE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Purpose" id="purpose">
        <Input
          id="purpose"
          required
          value={form.purpose}
          onChange={(event) => setForm((prev) => ({ ...prev, purpose: event.target.value }))}
        />
      </FormField>
      <FormField label="Valid until" id="validUntil">
        <Input
          id="validUntil"
          type="date"
          required
          value={form.validUntil}
          onChange={(event) => setForm((prev) => ({ ...prev, validUntil: event.target.value }))}
        />
      </FormField>
      <div className="flex flex-wrap gap-2">
        {CONSENT_SCOPES.map((scope) => (
          <button
            key={scope}
            type="button"
            onClick={() => toggleScope(scope)}
            className={`rounded-md border px-3 py-1.5 text-xs ${
              form.scopes.includes(scope)
                ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
                : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {scope}
          </button>
        ))}
      </div>
      <div className="w-32">
        <Button type="submit" loading={submitting} disabled={form.scopes.length === 0}>
          Grant access
        </Button>
      </div>
    </form>
  );
}

export default GrantConsentForm;
