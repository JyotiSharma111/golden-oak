import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const areas = [
  "Aubrey, TX",
  "Little Elm, TX",
  "Prosper, TX",
  "Frisco, TX",
  "Savannah, TX",
  "Cross Roads, TX",
];

const ServiceAreas = () => {
  return (
    <Section className="bg-gray-50">
      <Container>
        <Heading
          title="Proudly Serving North Texas"
          subtitle="We provide lawn care and landscaping services across Aubrey and surrounding communities."
        />

        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center text-gray-700 text-lg">
          {areas.map((area, i) => (
            <li key={i}>{area}</li>
          ))}
        </ul>

        <p className="text-center text-gray-600 mt-6">
          If you're nearby, we likely serve your area — just give us a call.
        </p>
      </Container>
    </Section>
  );
};

export default ServiceAreas;
