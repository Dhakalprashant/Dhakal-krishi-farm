import homeimg from '../assets/homebg.webp';

export default function Hero() {
  return (
    <section
      id="Home"
      className="relative min-h-screen flex items-center pt-16"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${homeimg})` }}
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Dhakal Krishi Farm
        </h1>

        <h2 className="mt-5 text-2xl text-gray-200">
          Honoring Our Soil, Nourishing Your Soul
        </h2>

        <div className="mt-5">
          <a
            href="#Contact"
            className="inline-block bg-green-700 text-white px-8 py-3 rounded-lg text-lg
                       hover:bg-green-600 hover:scale-105
                       transition duration-300 shadow-xl"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}