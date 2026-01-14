export default function About() {
  return (
    <section
      id="About"
      className="min-h-screen bg-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">

        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 max-w-3xl">
          The Heart of Agriculture in Mechinagar
        </h2>

        {/* Story */}
        <div className="mt-10 max-w-4xl text-gray-700 text-lg leading-relaxed space-y-6">
          <p>
            Established in the fertile landscapes of Mechinagar-1, Jhapa,
            Dhakal Krishi Farm is dedicated to restoring the link between
            the land and the community. We specialize in a holistic approach
            to farming—integrating seasonal crop production with ethical
            livestock management.
          </p>

          <p>
            From nutrient-rich seasonal vegetables and high-yielding seeds
            to fresh dairy and pasture-raised local chickens and goats,
            we ensure every product meets the highest standards of purity.
          </p>

          <p>
            At Dhakal Krishi, we don’t just harvest food; we cultivate health,
            sustainability, and the future of Nepali farming.
          </p>
        </div>

        {/* What We Do */}
        <div className="mt-20 grid sm:grid-cols-2 md:grid-cols-4 gap-8">

          <div className="p-6 bg-green-50 rounded-xl">
            <h3 className="text-xl font-semibold text-gray-900">
              Seasonal Vegetables
            </h3>
            <p className="mt-2 text-gray-600">
              Fresh, nutrient-rich crops grown naturally with care.
            </p>
          </div>

          <div className="p-6 bg-green-50 rounded-xl">
            <h3 className="text-xl font-semibold text-gray-900">
              Quality Seeds
            </h3>
            <p className="mt-2 text-gray-600">
              High-yielding seeds selected for local farming conditions.
            </p>
          </div>

          <div className="p-6 bg-green-50 rounded-xl">
            <h3 className="text-xl font-semibold text-gray-900">
              Fresh Dairy
            </h3>
            <p className="mt-2 text-gray-600">
              Pure milk produced through ethical livestock care.
            </p>
          </div>

          <div className="p-6 bg-green-50 rounded-xl">
            <h3 className="text-xl font-semibold text-gray-900">
              Ethical Livestock
            </h3>
            <p className="mt-2 text-gray-600">
              Pasture-raised local chickens and goats.
            </p>
          </div>

        </div>

        {/* Why Choose Us */}
        <div className="mt-20 grid md:grid-cols-3 gap-10 text-center">

          <div>
            <h4 className="text-xl font-semibold text-gray-900">
              Rooted in Nature
            </h4>
            <p className="mt-2 text-gray-600">
              Farming practices that respect soil, water, and life.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-900">
              Community Focused
            </h4>
            <p className="mt-2 text-gray-600">
              Supporting local families with honest, healthy food.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-900">
              Future Ready
            </h4>
            <p className="mt-2 text-gray-600">
              Building sustainable agriculture for generations.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}