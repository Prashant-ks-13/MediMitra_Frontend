import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthCardLayout from "../../components/AuthCardLayout.jsx";
import FormField from "../../components/FormField.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import { verifyMfa, DEV_MFA_CODE } from "../../api/authApi.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { PATHS } from "../../app/paths.js";

function MfaPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { setSession } = useAuth();
  const email = state?.email;
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!email) {
    navigate(PATHS.login, { replace: true });
    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const session = await verifyMfa({ email, code });
      setSession(session);
      navigate(PATHS.dashboard, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCardLayout title="Two-factor authentication" subtitle="Enter the code from your authenticator app">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField label="Authentication code" id="mfa-code">
          <Input
            id="mfa-code"
            name="code"
            inputMode="numeric"
            maxLength={6}
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
        </FormField>
        <p className="text-xs text-slate-400">Demo code: {DEV_MFA_CODE}</p>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="submit" loading={loading}>
          Verify and continue
        </Button>
      </form>
    </AuthCardLayout>
  );
}

export default MfaPage;
