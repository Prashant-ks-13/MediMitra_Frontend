import { forwardRef } from "react";

const Input = forwardRef(function Input({ className = "", ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={`rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 ${className}`}
      {...rest}
    />
  );
});

export default Input;
