import { Settings, Snowflake } from "lucide-react";

const cars = [
  { name: "Mercedes", type: "Sedan", price: 25, image: "/Img.png" },
  { name: "Mercedes", type: "Sport", price: 50, image: "/Img (1).png" },
  { name: "Mercedes", type: "Sedan", price: 45, image: "/Img (2).png" },
  { name: "Porsche", type: "SUV", price: 40, image: "/Img (3).png" },
  { name: "Toyota", type: "Sedan", price: 35, image: "/Img (4).png" },
  { name: "Porsche", type: "SUV", price: 50, image: "/Img (5).png" },
];
export default function CarList() {
  return (
    <section className=" py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Choose the car that <br /> suits you
          </h2>

          <button className="text-sm font-medium text-gray-700 cursor-pointer hover:text-black">
            View All →
          </button>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car, i) => (
            <div
              key={i}
              className="bg-[#FAFAFA] rounded-2xl p-5 shadow-sm hover:shadow-md transition"
            >
              {/* CAR IMAGE */}
              <div className="rounded-xl h-40 flex items-center justify-center mb-4">
                <img
                  src={car.image}
                  alt={car.name}
                  className="object-contain h-40 w-full opacity-70"
                />
              </div>

              {/* TITLE + PRICE */}
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold text-gray-800">{car.name}</h3>
                <p className="text-[#5937E0] font-semibold">
                  ${car.price}
                  <span className="text-xs text-gray-400"> /per day</span>
                </p>
              </div>

              <p className="text-sm text-gray-500 mb-3">{car.type}</p>

              {/* FEATURES */}
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-5">
                <span className="flex items-center gap-1">
                  <Settings size={14} /> Automat
                </span>
                <span>⛽ PB 95</span>
                <span className="flex items-center gap-1">
                  <Snowflake size={14} /> Air Conditioner
                </span>
              </div>

              {/* BUTTON */}
              <button className="w-full bg-[#5937E0] cursor-pointer  text-white py-3 rounded-lg text-sm font-medium">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
