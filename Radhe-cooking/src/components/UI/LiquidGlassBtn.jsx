export default function LiquidGlassButton({
  children,
  active = false,
  onClick,
  className = "",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-12 min-w-fit px-4 py-2 rounded-full text-xl font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${className}`}
      style={{background: active
          ? "linear-gradient(180deg, #3a2920 0%, #2a1d16 100%)"
          : "linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(242, 242, 246, 0.78) 100%)",
        color: active ? "#fdfbf7" : "#787880",
        border: active
          ? "1px solid #2a1d16"
          : "1px solid rgba(175, 175, 182, 0.75)",
        boxShadow: active
          ? "inset 0 2px 1px rgba(255,255,255,0.2), inset 0 -2px 1px rgba(0,0,0,0.25), 0 2px 15px rgba(42,29,22,0.22)"
          : "inset 0 2px 1px rgba(255,255,255,1), inset 0 -2px 1px rgba(255,255,255,0.85), 0 2px 15px rgba(42,29,22,0.2)",
        padding: active ? "0.4rem 1.5rem" : "0.4rem 1.5rem",
      }}
    >
      {children}
    </button>
  );
}
