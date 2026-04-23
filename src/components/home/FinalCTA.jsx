import Section from "../ui/Section";
import Container from "../ui/Container";
import Button from "../ui/Button";
import ctaBg from "../../assets/Beautiful-view-on-cute-backyard.jpg"; // your image



const FinalCTA = () => {
  return (
    <Section variant="none" className="text-center">
      
      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${ctaBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      <Container className="relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-xl">
          Ready for a Yard You’ll Love?
        </h2>

        <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 drop-shadow">
          Fast quotes. Friendly service. Guaranteed satisfaction.
        </p>

        <div className="flex justify-center gap-4">
          <Button href="tel:2146320802" variant="primary">
            Call Now
          </Button>

          <Button href="/contact" variant="secondary">
            Get a Free Quote
          </Button>
        </div>

        <p className="text-white/80 mt-6 text-sm drop-shadow">
          Serving Aubrey, Little Elm, Prosper, Frisco, Savannah, and Cross Roads, TX.
        </p>
      </Container>
    </Section>
  );
};

export default FinalCTA;


