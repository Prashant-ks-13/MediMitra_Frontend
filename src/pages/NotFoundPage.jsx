import { Link } from "react-router-dom";
import { PATHS } from "../app/paths.js";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-2 bg-slate-50 text-center">
      <p className="text-2xl font-semibold text-slate-800">Page not found</p>
      <p className="text-slate-500">The page you are looking for does not exist.</p>
      <Link to={PATHS.login} className="mt-2 text-brand-600 underline">
        Back to login
      </Link>
    </div>
  );
}

export default NotFoundPage;
