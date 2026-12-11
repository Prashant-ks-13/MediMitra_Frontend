import { useEffect, useState } from "react";
import { getAvailability, addAvailabilityRule, removeAvailabilityRule } from "../../api/doctorAvailabilityApi.js";
import AvailabilityRuleCard from "../../components/doctorPortal/AvailabilityRuleCard.jsx";
import AvailabilityRuleForm from "../../components/doctorPortal/AvailabilityRuleForm.jsx";

function DoctorAvailabilityPage() {
  const [rules, setRules] = useState(null);

  useEffect(() => {
    getAvailability().then(setRules);
  }, []);

  async function handleAdd(form) {
    const rule = await addAvailabilityRule(form);
    setRules((prev) => [...prev, rule].sort((a, b) => a.dayOfWeek - b.dayOfWeek));
  }

  async function handleRemove(ruleId) {
    await removeAvailabilityRule(ruleId);
    setRules((prev) => prev.filter((rule) => rule.id !== ruleId));
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Availability</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Weekly windows patients can book into.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {!rules ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
          ) : rules.length === 0 ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">No availability set yet.</p>
          ) : (
            rules.map((rule) => <AvailabilityRuleCard key={rule.id} rule={rule} onRemove={handleRemove} />)
          )}
        </div>
        <AvailabilityRuleForm onAdd={handleAdd} />
      </div>
    </div>
  );
}

export default DoctorAvailabilityPage;
