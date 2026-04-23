export default function Button({
  children,
  href = "#",
  className = "",
  variant = "primary",
}) {
  const variants = {
    primary:
      "bg-brand-primary text-white hover:bg-brand-dark shadow-md hover:shadow-lg",
    secondary:
      "bg-white text-brand-primary hover:bg-neutral-200 shadow-md hover:shadow-lg",
    outline:
      "border border-white text-white hover:bg-white/10 backdrop-blur-sm",
  };

  return (
    <a
      href={href}
      className={`
        inline-block
        px-6 py-3
        rounded-xl
        font-semibold
        transition
        relative z-20
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </a>
  );
}
