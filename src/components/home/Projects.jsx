import project1 from "../../assets/project1.jpeg";
import project2 from "../../assets/project2.jpeg";
import project3 from "../../assets/project3.jpeg";

const projects = [
  { img: project1, title: "Modern Pool + Patio" },
  { img: project2, title: "Outdoor Kitchen Build" },
  { img: project3, title: "Luxury Backyard Remodel" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">Recent Projects</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {projects.map((p) => (
          <div key={p.title} className="rounded-xl overflow-hidden shadow-card">
            <img src={p.img} alt={p.title} className="h-56 w-full object-cover" />
            <div className="p-4 font-medium">{p.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
