import { useEffect, useState } from "react";
import { getFamilyMembers, inviteCaregiver, revokeFamilyAccess } from "../../api/familyApi.js";
import FamilyMemberCard from "../../components/family/FamilyMemberCard.jsx";
import InviteCaregiverForm from "../../components/family/InviteCaregiverForm.jsx";

function FamilyPage() {
  const [members, setMembers] = useState(null);

  useEffect(() => {
    getFamilyMembers().then(setMembers);
  }, []);

  async function handleInvite(form) {
    const member = await inviteCaregiver(form);
    setMembers((prev) => [...prev, member]);
  }

  async function handleRevoke(memberId) {
    await revokeFamilyAccess(memberId);
    setMembers((prev) => prev.filter((member) => member.id !== memberId));
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Family & caregivers</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Invite family members to follow your health record with your consent.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {!members ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
          ) : members.length === 0 ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">No family members linked yet.</p>
          ) : (
            members.map((member) => (
              <FamilyMemberCard key={member.id} member={member} onRevoke={handleRevoke} />
            ))
          )}
        </div>
        <InviteCaregiverForm onInvite={handleInvite} />
      </div>
    </div>
  );
}

export default FamilyPage;
