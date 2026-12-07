import Card from "./Card.jsx";

function AuthCardLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <p className="mb-6 text-center text-2xl font-bold text-brand-700">MediMitra</p>
        <Card title={title} subtitle={subtitle}>
          {children}
        </Card>
      </div>
    </div>
  );
}

export default AuthCardLayout;
