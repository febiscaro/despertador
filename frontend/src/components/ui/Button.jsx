export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`w-full rounded-xl px-4 py-3 font-semibold transition active:scale-[0.99] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
