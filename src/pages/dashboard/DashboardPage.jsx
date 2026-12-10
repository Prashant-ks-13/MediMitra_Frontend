import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { getDashboardOverview } from "../../api/dashboardApi.js";
import StatCard from "../../components/dashboard/StatCard.jsx";
import QuickActions from "../../components/dashboard/QuickActions.jsx";
import UpcomingAppointments from "../../components/dashboard/UpcomingAppointments.jsx";
import RecentInsights from "../../components/dashboard/RecentInsights.jsx";

function DashboardPage() {
  const { session } = useAuth();
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    getDashboardOverview().then(setOverview);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Welcome, {session?.email}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Here is what is happening with your health record.</p>
      </div>

      {overview ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label="Family members" value={overview.stats.familyMembers} />
            <StatCard label="Active consents" value={overview.stats.activeConsents} />
            <StatCard label="Pending lab results" value={overview.stats.pendingLabResults} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <UpcomingAppointments appointments={overview.upcomingAppointments} />
            </div>
            <QuickActions />
          </div>

          <RecentInsights insights={overview.recentInsights} />
        </>
      ) : (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading your dashboard…</p>
      )}
    </div>
  );
}

export default DashboardPage;
