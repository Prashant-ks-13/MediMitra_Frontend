import { useAuth } from "../../context/AuthContext.jsx";

function DashboardPage() {
  const { session } = useAuth();

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold text-slate-900">Welcome, {session?.email}</h1>
      <p className="mt-1 text-sm text-slate-500">
        Your health dashboard is on its way. Records, bookings and insights will appear here.
      </p>
    </div>
  );
}

export default DashboardPage;
