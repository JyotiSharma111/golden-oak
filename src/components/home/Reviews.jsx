import Section from "../ui/Section";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Card from "../ui/Card";

const reviews = [
  {
    text: "Golden Oak did an amazing job on our yard. Professional, on time, and the lawn has never looked better.",
    author: "Homeowner in Aubrey, TX",
  },
  {
    text: "Fast quote, fair pricing, and great communication. Highly recommend for ongoing lawn maintenance.",
    author: "Homeowner in Little Elm, TX",
  },
  {
    text: "They transformed our front yard in a single day. We get compliments from neighbors all the time.",
    author: "Homeowner in Prosper, TX",
  },
];

const Reviews = () => {
  return (
    <Section>
      <Container>
        <Heading title="What Our Customers Say" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <Card key={i} variant="warm"> 
              <p className="text-gray-700 mb-4">“{review.text}”</p>
              <p className="text-sm text-gray-500">{review.author}</p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.google.com/maps/place/The+Golden+Oak+Lawn+Care"
            target="_blank"
            rel="noreferrer"
            className="text-green-700 font-semibold"
          >
            See More Reviews →
          </a>
        </div>
      </Container>
    </Section>
  );
};

export default Reviews;
