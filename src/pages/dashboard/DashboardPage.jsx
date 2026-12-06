import { useNavigate } from "react-router-dom";
import Button from "../../components/Button.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { PATHS } from "../../app/paths.js";

function DashboardPage() {
  const navigate = useNavigate();
  const { session, logout } = useAuth();

  async function handleLogout() {
    await logout();
    navigate(PATHS.login, { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Welcome, {session?.email}</h1>
        <p className="mt-1 text-sm text-slate-500">
          Your health dashboard is on its way. Records, bookings and insights will appear here.
        </p>
        <div className="mt-6 w-40">
          <Button variant="secondary" onClick={handleLogout}>
            Log out
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
