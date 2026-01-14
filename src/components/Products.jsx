import fruits from "../assets/fruits.jpg";
import vegetables from "../assets/vegetables.jpg";
import seeds from "../assets/seeds.jpg";
import nursery from "../assets/nursery.jpg";
import livestock from "../assets/livestock.jpg"; 
const products = [
  {
    title: "Fresh Fruits",
    image: fruits,
    alt: "Fresh fruits from Dhakal Krishi Farm",
    description: "Naturally grown seasonal fruits harvested with care.",
  },
  {
    title: "Fresh Vegetables",
    image: vegetables,
    alt: "Fresh vegetables from Dhakal Krishi Farm",
    description: "Daily harvested vegetables grown without harmful chemicals.",
  },
  {
    title: "Organic Seeds",
    image: seeds,
    alt: "Organic seeds from Dhakal Krishi Farm",
    description: "High-quality seeds selected for healthy crop production.",
  },
  {
    title: "Plant Nursery",
    image: nursery,
    alt: "Plant nursery at Dhakal Krishi Farm",
    description: "Healthy saplings nurtured for strong and sustainable growth.",
  },
  {
    title: "Livestock & Dairy",
    image: livestock,
    alt: "Livestock and dairy farming at Dhakal Krishi Farm",
    description:
      "Ethically raised chickens, goats, and fresh dairy products.",
  },
];

export default function Products() {
  return (
    <section id="Products" className="bg-green-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-green-800">
          Our Products
        </h2>
        <p className="mt-4 text-center text-gray-700 max-w-2xl mx-auto">
          A diverse range of farm products grown and raised responsibly with
          respect for nature and community.
        </p>

        {/* Products Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden
                         hover:shadow-xl hover:-translate-y-2
                         transition-all duration-300 group"
            >
              {/* Image */}
              <div className="h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover
                             group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-green-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}