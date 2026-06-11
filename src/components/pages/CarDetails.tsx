"use client";

import { useState } from "react";
import CarList from "../CarList";

const car = {
  name: "BMW",
  price: 25,
  image: "/ful.png",
  gallery: ["/cars.png", "/short.png", "/Img (5).png"],
  specs: [
    { label: "Gear Box", value: "Automatic" },
    { label: "Fuel", value: "Petrol" },
    { label: "Doors", value: "2" },
    { label: "Air Conditioner", value: "Yes" },
    { label: "Seats", value: "5" },
    { label: "Distance", value: "500" },
  ],
  features: ["ABS", "Air Bags", "Cruise Control", "Air Conditioner"],
};

export default function CarDetails() {
  const [mainImage, setMainImage] = useState(car.image);

  return (
   <>
    <section className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl font-bold">{car.name}</h2>
          <p className="text-[#5937E0] text-xl font-semibold mt-2">
            ${car.price} <span className="text-sm text-gray-500">/ day</span>
          </p>

          {/* Main Image */}
          <img
            src={mainImage}
            className="w-full h-64 object-contain my-6"
          />

          {/* Thumbnails */}
          <div className="flex gap-4">
            {car.gallery.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className="w-20 h-16 object-cover rounded-lg cursor-pointer border hover:border-purple-500"
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h3 className="text-xl font-semibold mb-6">
            Technical Specification
          </h3>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-4">
            {car.specs.map((item, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-lg shadow-sm"
              >
                <p className="text-sm text-gray-500">{item.label}</p>
                <p className="font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Button */}
          <button className="mt-6  bg-[#5937E0] text-white py-3 rounded-lg px-12 cursor-pointer">
            Rent a car
          </button>

          {/* Features */}
          <div className="mt-8">
            <h4 className="font-semibold mb-4">Car Equipment</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {car.features.map((f, i) => (
                <p key={i} className="flex items-center gap-2">
                  ✅ {f}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    <CarList/>
   </>
  );
}