import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCardLayout from "../../components/AuthCardLayout.jsx";
import FormField from "../../components/FormField.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import { login } from "../../api/authApi.js";
import { PATHS } from "../../app/paths.js";

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await login(form);
      if (result.requiresOtp) {
        navigate(PATHS.verifyOtp, { state: { email: result.email } });
      } else if (result.requiresMfa) {
        navigate(PATHS.mfa, { state: { email: result.email } });
      } else {
        navigate(PATHS.dashboard);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCardLayout title="Welcome back" subtitle="Sign in to your health record">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField label="Email" id="email">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </FormField>
        <FormField label="Password" id="password">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={handleChange}
          />
        </FormField>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="submit" loading={loading}>
          Sign in
        </Button>
        <p className="text-center text-sm text-slate-500">
          New to MediMitra?{" "}
          <Link to={PATHS.signup} className="font-medium text-brand-600">
            Create an account
          </Link>
        </p>
      </form>
    </AuthCardLayout>
  );
}

export default LoginPage;
