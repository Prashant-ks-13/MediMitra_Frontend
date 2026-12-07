import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { PATHS } from "../app/paths.js";
import Button from "./Button.jsx";

function Header() {
  const navigate = useNavigate();
  const { session, logout } = useAuth();

  async function handleLogout() {
    await logout();
    navigate(PATHS.login, { replace: true });
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <p className="text-lg font-bold text-brand-700 md:hidden">MediMitra</p>
      <div className="hidden md:block" />
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600">{session?.email}</span>
        <div className="w-28">
          <Button variant="secondary" onClick={handleLogout}>
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
