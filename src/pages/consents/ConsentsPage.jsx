import { useEffect, useState } from "react";
import { getConsents, grantConsent, revokeConsent } from "../../api/consentApi.js";
import ConsentCard from "../../components/consents/ConsentCard.jsx";
import GrantConsentForm from "../../components/consents/GrantConsentForm.jsx";

function ConsentsPage() {
  const [consents, setConsents] = useState(null);

  useEffect(() => {
    getConsents().then(setConsents);
  }, []);

  async function handleGrant(form) {
    const consent = await grantConsent(form);
    setConsents((prev) => [...prev, consent]);
  }

  async function handleRevoke(consentId) {
    const updated = await revokeConsent(consentId);
    setConsents((prev) => prev.map((consent) => (consent.id === consentId ? updated : consent)));
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Consents</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Control who can access your health data and for how long.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {!consents ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
          ) : (
            consents.map((consent) => (
              <ConsentCard key={consent.id} consent={consent} onRevoke={handleRevoke} />
            ))
          )}
        </div>
        <GrantConsentForm onGrant={handleGrant} />
      </div>
    </div>
  );
}

export default ConsentsPage;
