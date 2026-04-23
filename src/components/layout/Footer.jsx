export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-lg font-semibold">Golden Oak Outdoor Living</p>
        <p className="opacity-70 mt-2">Serving North Texas with premium outdoor construction.</p>
        <p className="opacity-50 mt-4 text-sm">© {new Date().getFullYear()} Golden Oak. All rights reserved.</p>
      </div>
    </footer>
  );
}
