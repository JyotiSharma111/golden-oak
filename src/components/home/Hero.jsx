import heroImg from "../../assets/Beautiful-view-on-cute-backyard.jpg"

export default function Hero() {
  return (
    <section
      className="relative h-[80vh] flex items-center justify-center text-white"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 text-center max-w-2xl px-6">
        <h1 className="text-5xl font-bold mb-4">
          Transform Your Backyard Into a Luxury Oasis
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Custom pools, outdoor kitchens, patios, and complete outdoor living spaces.
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-3 rounded-xl font-semibold text-white bg-green-700 hover:bg-green-800 transition shadow-md"
        >
          Get a Free Quote
        </a>
      </div>
    </section>
  );
}

