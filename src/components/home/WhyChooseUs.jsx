import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Card from "../ui/Card";

const reasons = [
  {
    title: "Locally Owned & Operated",
    desc: "We live and work in North Texas and treat your yard like our own.",
  },
  {
    title: "5‑Star Rated Service",
    desc: "Trusted by homeowners across Aubrey, Little Elm, and Prosper.",
  },
  {
    title: "Fast Response Times",
    desc: "Get a quote the same day and service scheduled quickly.",
  },
  {
    title: "Quality Work, Every Time",
    desc: "No shortcuts, no surprises — just consistent, professional results.",
  },
];

const WhyChooseUs = () => {
  return (
    <Section className="bg-gray-50">
      <Container>
        <Heading
          title="Why Homeowners Choose Golden Oak"
          subtitle="We focus on reliability, communication, and quality — every single visit."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, i) => (
            <Card key={i} variant="stone">
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default WhyChooseUs;
