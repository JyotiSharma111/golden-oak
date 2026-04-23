export default function Section({
  children,
  className = "",
  variant = "default",
}) {
  const variants = {
    default: "bg-white",
    warm: "bg-gradient-to-br from-[#F8F3EC] to-[#EDE3D4]",
    neutral: "bg-gradient-to-br from-white to-neutral-100",
    stone: "bg-gradient-to-br from-neutral-100 to-neutral-200",
    none: "", // for image-based sections
  };

  return (
    <section className={`relative py-20 px-6 ${variants[variant]} ${className}`}>
      <div className="max-w-6xl mx-auto relative z-10">
        {children}
      </div>
    </section>
  );
}
