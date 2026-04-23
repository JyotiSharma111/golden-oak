import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const steps = [
  {
    title: "Request a Free Quote",
    desc: "Tell us about your property and the services you need.",
  },
  {
    title: "We Visit Your Property",
    desc: "We’ll assess your yard and provide a clear, upfront estimate.",
  },
  {
    title: "Enjoy a Beautiful Yard",
    desc: "We handle the work so you can enjoy a clean, healthy outdoor space.",
  },
];

const Process = () => {
  return (
    <Section>
      <Container>
        <Heading
          title="How It Works"
          subtitle="A simple, stress‑free process from start to finish."
        />

        <ol className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <li key={i} className="text-center">
              <div className="text-4xl font-bold text-green-700 mb-4">{i + 1}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
};

export default Process;
