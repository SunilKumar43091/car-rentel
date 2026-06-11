"use client";
import { useState } from "react";

const filters = ["all", "sedan", "cabriolet", "pickup", "suv", "minivan"];
const vehicles = [
  {
    name: "Mercedes",
    type: "Sedan",
    price: 25,
    image: "/Img (1).png",
    specs: ["Automatic", "5 Seats", "Air Conditioner"],
    category: "sedan",
  },
  {
    name: "Mercedes",
    type: "Sedan",
    price: 50,
    image: "/Img (2).png",
    specs: ["Manual", "5 Seats", "Air Conditioner"],
    category: "sedan",
  },
  {
    name: "Porsche",
    type: "SUV",
    price: 40,
    image: "/Img (3).png",
    specs: ["Automatic", "5 Seats", "Air Conditioner"],
    category: "suv",
  },
  {
    name: "Toyota",
    type: "Sedan",
    price: 35,
    image: "/Img (4).png",
    specs: ["Manual", "5 Seats", "Air Conditioner"],
    category: "sedan",
  },
  {
    name: "Maybach",
    type: "Sedan",
    price: 70,
    image: "/Img (5).png",
    specs: ["Automatic", "5 Seats", "Air Conditioner"],
    category: "sedan",
  },
];
export default function VehicleSection() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? vehicles : vehicles.filter((v) => v.category === active);

  return (
    <section className=" py-14">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6">
          Select a vehicle group
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition cursor-pointer
              ${
                active === item
                  ? "bg-[#5937E0] text-white"
                  : "bg-[#F9F9F9] text-gray-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((car, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-36 object-contain mb-4"
              />

              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{car.name}</h3>
                  <p className="text-sm text-gray-500">{car.type}</p>
                </div>
                <p className="text-[#5937E0] font-bold">
                  ${car.price}
                  <span className="text-xs text-gray-500"> / per day</span>
                </p>
              </div>

              {/* Specs */}
              <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-3">
                {car.specs.map((s, idx) => (
                  <span key={idx}>⚙️ {s}</span>
                ))}
              </div>

              {/* Button */}
              <button className="mt-4 w-full bg-[#5937E0] text-white py-3 cursor-pointer rounded-lg text-sm">
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Brands */}
        <div className="mt-16 bg-white rounded-xl py-6 flex justify-between items-center opacity-80">
          <img src="/Logo (1).png" className="" />
          <img src="/Logo (2).png" className="" />
          <img src="/Logo (3).png" className="" />
          <img src="/Logo (4).png" className="" />
          <img src="/Logo (5).png" className="" />
          <img src="/layer1.png" className="" />
        </div>
      </div>
    </section>
  );
}
