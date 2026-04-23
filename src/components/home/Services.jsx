import outdoorKitchen from "../../assets/outdoor-kitchen.jpg";
import patio from "../../assets/patio.jpeg";
import pool from "../../assets/pool.jpeg";

const services = [
  {
    title: "Custom Pools",
    img: pool,
    desc: "Premium pools designed for beauty, durability, and relaxation.",
  },
  {
    title: "Outdoor Kitchens",
    img: outdoorKitchen,
    desc: "Fully equipped outdoor cooking and entertainment spaces.",
  },
  {
    title: "Patios & Pergolas",
    img: patio,
    desc: "Beautiful shaded structures and stone patios built to last.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-neutral-100">
      <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {services.map((s) => (
          <div key={s.title} className="bg-white shadow-card rounded-xl overflow-hidden">
            <img src={s.img} alt={s.title} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-neutral-700">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
