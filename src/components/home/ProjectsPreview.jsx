import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Card from "../ui/Card";

const projects = [
  {
    title: "Backyard Sod Installation – Aubrey, TX",
    desc: "Complete sod replacement and edging for a new‑build home.",
  },
  {
    title: "Front Yard Refresh – Little Elm, TX",
    desc: "Mulch, rock, and plant updates to boost curb appeal.",
  },
  {
    title: "Full Cleanup & Trim – Prosper, TX",
    desc: "Overgrown yard cleanup, tree trimming, and haul‑off.",
  },
];

const ProjectsPreview = () => {
  return (
    <Section className="bg-white">
      <Container>
        <Heading
          title="Recent Lawn & Landscaping Projects"
          subtitle="Before‑and‑after transformations from real properties in North Texas."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Card key={i}>
              <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600">{project.desc}</p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="/projects" className="text-green-700 font-semibold">
            View All Projects →
          </a>
        </div>
      </Container>
    </Section>
  );
};

export default ProjectsPreview;
