import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Card from "../ui/Card";

const services = [
  {
    title: "Lawn Care & Maintenance",
    desc: "Keep your lawn healthy, green, and perfectly maintained all season long.",
    link: "/services/lawn-care",
  },
  {
    title: "Landscaping Design & Installation",
    desc: "Upgrade your curb appeal with custom landscaping tailored to your home.",
    link: "/services/landscaping",
  },
  {
    title: "Sod Installation",
    desc: "Instantly transform your yard with fresh, professionally installed sod.",
    link: "/services/sod-installation",
  },
  {
    title: "Mulch & Rock Installation",
    desc: "Refresh your beds with clean, sharp mulch and rock installs.",
    link: "/services/mulch-rock",
  },
  {
    title: "Yard Cleanups & Haul‑Off",
    desc: "Seasonal cleanups, debris removal, and full yard refreshes.",
    link: "/services/yard-cleanup",
  },
  {
    title: "Tree Trimming & Pruning",
    desc: "Keep your trees healthy, safe, and looking their best.",
    link: "/services/tree-trimming",
  },
];

const ServicesOverview = () => {
  return (
    <Section>
      <Container>
        <Heading
          title="Our Lawn & Landscaping Services"
          subtitle="Full‑service lawn care and landscaping for North Texas homeowners."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Card key={i}>
              <h3 className="text-xl font-semibold mb-2">
                <a href={service.link}>{service.title}</a>
              </h3>
              <p className="text-gray-600 mb-3">{service.desc}</p>
              <a href={service.link} className="text-green-700 font-semibold">
                Learn More →
              </a>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ServicesOverview;
