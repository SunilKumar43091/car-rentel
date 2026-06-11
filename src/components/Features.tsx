import { MapPin, Car, Wallet } from "lucide-react";

export default function Features() {
  return (
    <section className=" py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP FEATURES */}
        <div className="grid md:grid-cols-3 gap-10 text-center mb-16">
          
          <div>
            <MapPin className="mx-auto mb-4" size={36} />
            <h3 className="font-semibold text-lg mb-2">Availability</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">
              Diam tincidunt tincidunt erat at semper fermentum. Id ultricies quis
            </p>
          </div>

          <div>
            <Car className="mx-auto mb-4" size={36} />
            <h3 className="font-semibold text-lg mb-2">Comfort</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">
              Gravida auctor fermentum morbi vulputate ac egestas orci
            </p>
          </div>

          <div>
            <Wallet className="mx-auto mb-4" size={36} />
            <h3 className="font-semibold text-lg mb-2">Savings</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">
              Pretium convallis id diam sed commodo vestibulum lobortis volutpat
            </p>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="grid lg:grid-cols-2 gap-12 items-center md:px-6">
          
          {/* LEFT IMAGE */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
              alt="car"
              className="rounded-2xl w-full h-[400px] object-cover"
            />
          </div>

          {/* RIGHT STEPS */}
          <div className="space-y-8">
            
            {[
              {
                title: "Erat at semper",
                desc: "Non amet fermentum est in enim at sit ullamcorper."
              },
              {
                title: "Urna nec vivamus risus duis arcu",
                desc: "Aliquam adipiscing velit semper morbi purus non eu cursus."
              },
              {
                title: "Lobortis euismod imperdiet tempus",
                desc: "Viverra scelerisque mauris et nullam molestie."
              },
              {
                title: "Cras nulla aliquet nam eleifend amet et",
                desc: "Aliquam adipiscing velit semper morbi purus non eu."
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                
                {/* NUMBER */}
                <div className="bg-[#5937E0] text-white w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium">
                  {i + 1}
                </div>

                {/* TEXT */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}