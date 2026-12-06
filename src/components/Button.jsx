const VARIANT_CLASSES = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 disabled:bg-brand-300",
  secondary: "bg-white text-brand-700 border border-brand-300 hover:bg-brand-50",
};

function Button({ variant = "primary", type = "button", loading = false, children, className = "", ...rest }) {
  return (
    <button
      type={type}
      disabled={loading || rest.disabled}
      className={`inline-flex w-full items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}

export default Button;
