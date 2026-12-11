import { Outlet } from "react-router-dom";
import DoctorSidebar from "../../components/DoctorSidebar.jsx";
import Header from "../../components/Header.jsx";

function DoctorLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <DoctorSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DoctorLayout;
