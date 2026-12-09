import Button from "../Button.jsx";

const STATUS_CLASSES = {
  ACTIVE: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
  PENDING: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

function FamilyMemberCard({ member, onRevoke }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{member.caregiverName}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {member.relationship} · {member.caregiverEmail}
        </p>
        <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[member.status]}`}>
          {member.status}
        </span>
      </div>
      <div className="w-24">
        <Button variant="secondary" onClick={() => onRevoke(member.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}

export default FamilyMemberCard;
