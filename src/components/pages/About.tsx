import ExtraSection from "../ExtraSection";
import FAQSection from "../FAQSection";
import { useState } from "react";
import { Play } from 'lucide-react';


export default function About() {
   const [open, setOpen] = useState(false);
  return (
   <>
    <section >
      <div className="max-w-7xl mx-auto py-12 px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">About Us</h2>
          <p className="text-gray-500 text-sm mt-2">Home / About Us</p>
        </div>

        {/* Top Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          
          {/* Left Big Text */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold leading-snug">
              Where every drive feels extraordinary
            </h3>
          </div>

          {/* Middle */}
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold">Variety Brands</h4>
              <p className="text-sm text-gray-500 mt-2">
               Platea non auctor fermentum sollicitudin. Eget adipiscing augue sit quam natoque ornare cursus viverra odio
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Maximum Freedom</h4>
              <p className="text-sm text-gray-500 mt-2">
              Diam quam gravida ultricies velit duis consequat integer. Est aliquam posuere vel rhoncus massa volutpat in
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold">Awesome Support</h4>
              <p className="text-sm text-gray-500 mt-2">
               Eget adipiscing augue sit quam natoque ornare cursus viverra odio. Diam quam gravida ultricies velit
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Flexibility On The Go</h4>
              <p className="text-sm text-gray-500 mt-2">
               Vitae pretium nulla sed quam id nisl semper. Vel non in proin egestas dis.faucibus rhoncus. Iaculis dignissim aenean pellentesque nisl
              </p>
            </div>
          </div>

        </div>

        {/* Video Section */}
        <div className="mt-12 rounded-xl overflow-hidden relative">
        <img
          src="/Imgvideo.png"
          alt="video"
          className="w-full h-[290px] md:h-[400px] object-cover"
        />

        <button
          onClick={() => setOpen(true)}
          className="absolute inset-0 flex items-center justify-center cursor-pointer"
        >
          <div className="bg-[#5937E0] text-white p-4 rounded-full shadow-lg text-2xl">
          <Play size={24} />
          </div>
        </button>
      </div>

      {/* Popup Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="relative w-[90%] md:w-[800px]">
            
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-10 right-0 text-white text-2xl cursor-pointer"
            >
              ✕
            </button>

            {/* Video */}
            <iframe
              className="w-full h-[250px] md:h-[450px] rounded-lg"
              src="https://www.youtube.com/embed/your_video_id"
              title="Car Video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
  )}
        {/* Stats */}
        <div className="grid grid-cols-3 text-center mt-10 gap-4">
          <div>
            <h3 className="text-2xl md:text-5xl font-bold text-[#5937E0]">20k+</h3>
            <p className="text-sm text-black font-bold">Happy customers</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-5xl font-bold text-[#5937E0]">540+</h3>
            <p className="text-sm text-black font-bold">Count of cars</p>
          </div>
          <div>
            <h3 className="text-2xl md:text-5xl font-bold text-[#5937E0]">25+</h3>
            <p className="text-sm text-black font-bold">Years of experience</p>
          </div>
        </div>

      </div>
    </section>
    <ExtraSection/>
    <FAQSection/>
   </>
  );
}