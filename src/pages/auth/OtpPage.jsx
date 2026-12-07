import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthCardLayout from "../../components/AuthCardLayout.jsx";
import FormField from "../../components/FormField.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import { requestOtp, verifyOtp, DEV_OTP_CODE } from "../../api/authApi.js";
import { PATHS } from "../../app/paths.js";

function OtpPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const email = state?.email;
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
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
      const result = await verifyOtp({ email, code });
      navigate(PATHS.mfa, { state: { email: result.email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError("");
    setInfo("");
    await requestOtp({ email });
    setInfo(`A new code was sent to ${email}.`);
  }

  return (
    <AuthCardLayout title="Verify your email" subtitle={`Enter the 6-digit code sent to ${email}`}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField label="Verification code" id="code">
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            maxLength={6}
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
        </FormField>
        <p className="text-xs text-slate-400">Demo code: {DEV_OTP_CODE}</p>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {info ? <p className="text-sm text-brand-600">{info}</p> : null}
        <Button type="submit" loading={loading}>
          Verify
        </Button>
        <Button type="button" variant="secondary" onClick={handleResend}>
          Resend code
        </Button>
      </form>
    </AuthCardLayout>
  );
}

export default OtpPage;
