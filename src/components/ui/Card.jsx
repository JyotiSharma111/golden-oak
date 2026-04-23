export default function Card({ children, className = "", variant = "default" }) {
  const variants = {
    default: "bg-white",
    warm: "bg-gradient-to-br from-[#F8F3EC] to-[#EDE3D4]",
    neutral: "bg-gradient-to-br from-white to-neutral-100",
    stone: "bg-gradient-to-br from-neutral-100 to-neutral-200",
  };

  return (
    <div
      className={`rounded-xl p-6 shadow-card ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
