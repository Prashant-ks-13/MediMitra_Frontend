function Card({ title, subtitle, children, className = "" }) {
  return (
    <div className={`w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
      {title ? <h1 className="text-xl font-semibold text-slate-900">{title}</h1> : null}
      {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
      <div className={title || subtitle ? "mt-6" : ""}>{children}</div>
    </div>
  );
}

export default Card;
