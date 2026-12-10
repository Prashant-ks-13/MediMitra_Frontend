import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { getProfile, updateProfile } from "../../api/settingsApi.js";
import Card from "../../components/Card.jsx";
import FormField from "../../components/FormField.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import ThemeToggle from "../../components/settings/ThemeToggle.jsx";

function SettingsPage() {
  const { session } = useAuth();
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getProfile(session?.email).then(setProfile);
  }, [session?.email]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await updateProfile(profile);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Settings</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your profile and app preferences.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Profile">
          {!profile ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <FormField label="Email" id="profileEmail">
                <Input id="profileEmail" value={session?.email ?? ""} disabled />
              </FormField>
              <FormField label="Display name" id="displayName">
                <Input
                  id="displayName"
                  value={profile.displayName}
                  onChange={(event) => setProfile((prev) => ({ ...prev, displayName: event.target.value }))}
                />
              </FormField>
              <FormField label="Phone" id="phone">
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(event) => setProfile((prev) => ({ ...prev, phone: event.target.value }))}
                />
              </FormField>
              {saved ? <p className="text-sm text-brand-600 dark:text-brand-400">Profile saved.</p> : null}
              <div className="w-32">
                <Button type="submit" loading={saving}>
                  Save
                </Button>
              </div>
            </form>
          )}
        </Card>

        <Card title="Appearance" subtitle="Choose how MediMitra looks on this device">
          <ThemeToggle />
        </Card>
      </div>
    </div>
  );
}

export default SettingsPage;
