import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCardLayout from "../../components/AuthCardLayout.jsx";
import FormField from "../../components/FormField.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import { signup } from "../../api/authApi.js";
import { PATHS } from "../../app/paths.js";

function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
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
      const result = await signup(form);
      navigate(PATHS.verifyOtp, { state: { email: result.email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCardLayout title="Create your account" subtitle="Keep your family's health in one place">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField label="Full name" id="fullName">
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            value={form.fullName}
            onChange={handleChange}
          />
        </FormField>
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
            autoComplete="new-password"
            minLength={8}
            required
            value={form.password}
            onChange={handleChange}
          />
        </FormField>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <Button type="submit" loading={loading}>
          Create account
        </Button>
        <p className="text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to={PATHS.login} className="font-medium text-brand-600">
            Sign in
          </Link>
        </p>
      </form>
    </AuthCardLayout>
  );
}

export default SignupPage;
