export default function ContactForm() {
  return (
    <section id="contact" className="py-20 px-6 bg-neutral-100">
      <div className="max-w-3xl mx-auto bg-white shadow-card rounded-xl p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Request a Free Quote
        </h2>

        <form
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
          className="grid gap-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="border p-4 rounded-xl"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="border p-4 rounded-xl"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="border p-4 rounded-xl"
          />

          <textarea
            name="message"
            placeholder="Tell us about your project"
            className="border p-4 rounded-xl h-32"
          ></textarea>

          <button
            type="submit"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white bg-green-700 hover:bg-green-800 transition shadow-md"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
