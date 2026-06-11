import { Car, Users, Calendar, Gauge } from "lucide-react";

export default function Facts() {
  const stats = [
    { icon: <Car size={20} />, value: "540+", label: "Cars" },
    { icon: <Users size={20} />, value: "20k+", label: "Customers" },
    { icon: <Calendar size={20} />, value: "25+", label: "Years" },
    { icon: <Gauge size={20} />, value: "20m+", label: "Miles" },
  ];

  return (
    <section className="px-4 py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto rounded-[32px] overflow-hidden relative px-6 py-16 text-center text-white"
        style={{
          background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
        }}
      >

        {/* BACKGROUND IMAGE (CAR SHADOW EFFECT) */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
            alt="car"
            className="w-full h-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Facts In Numbers
          </h2>

          <p className="text-sm md:text-base text-gray-200 max-w-xl mx-auto mb-12">
            Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien
            bibendum ullamcorper in.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((item, i) => (
              <div
                key={i}
                className="bg-white text-gray-800 rounded-xl px-5 py-4 flex items-center gap-4  shadow-md w-full"
              >
                {/* ICON */}
                <div className="bg-orange-500 text-white p-3 rounded-lg">
                  {item.icon}
                </div>

                {/* TEXT */}
                <div className="text-left">
                  <p className="text-lg font-bold">{item.value}</p>
                  <p className="text-md text-gray-500">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}