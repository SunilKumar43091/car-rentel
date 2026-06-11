import { CircleCheck } from "lucide-react";

export default function ExtraSection() {
  return (
    <section>
      <div className="max-w-7xl mx-auto space-y-16 py-12 px-6">
        {/* Unlock Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <h2 className="text-xl md:text-5xl font-bold mb-4">
              Unlock unforgettable memories on the road
            </h2>

            <p className="text-gray-500 text-sm mb-6">
              Aliquam adipiscing velit semper morbi. Purus non eu cursus
              porttitor tristique.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
              {[
                "Velit semper morbi. Purus non eu cursus",
                "Purus non eu cursus porttitor tristique",
                "Aliquam adipiscing velit semper morbi",
                "Quis nunc interdum gravida ullamcorper",
              ].map((item, i) => (
                <div key={i} className="flex gap-2">
                  <CircleCheck size={30} className="text-[#5937E0]  " />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1493238792000-8113da705763"
              className="rounded-xl w-full h-[300px] object-cover"
              alt=""
            />
          </div>
        </div>

        {/* App Download Section */}
        <div className="bg-gradient-to-r from-[#5937E0] to-indigo-500 rounded-2xl p-6 md:p-10 relative md:mt-80 mt-40">
          <div className="grid md:grid-cols-2 items-center gap-6">
            {/* Phone */}
            <div className="flex justify-center md:justify-center">
              <div className="md:w-[300px] md:h-[600px] bg-white rounded-3xl border-4 md:-mt-44 -mt-28 border-black">
                <img className="w-full h-full object-cover rounded-3xl" src="https://plus.unsplash.com/premium_photo-1664201890509-2206333efa1f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://plus.unsplash.com/premium_photo-1673463876287-13c16606973c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
              </div>
            </div>

            {/* Content */}
            <div className="text-white text-center md:text-left">
              <p className="text-sm opacity-80">DOWNLOAD OUR APP</p>
              <h2 className="text-xl md:text-5xl font-bold my-3">
                Download our app
              </h2>

              <p className="text-sm opacity-80 mb-4">
                Turpis morbi enim nisi pulvinar leo dui tellus. Faucibus egestas semper diam rutrum dictumst ut donec. Nisi nisi morbi vel in vulputate. Nulla nam eget urna fusce vulputate at risus
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  <img src="/App Store.svg" alt="" className="h-10" />
                  <img src="/Google Play.svg" alt="" className="h-10" />
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div>
          <h2 className="text-center text-xl md:text-5xl font-bold mb-8">
            Reviews from our customers
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                {/* Content */}
                <div className="p-6 text-center">
                  <p className="text-[#5937E0] text-2xl"><img src="/shpes.svg" alt="" /></p>
                  <p className="text-sm text-black font-bold mt-10 mb-20">
                    Et aliquet netus at sapien pellentesque mollis nec dignissim maecenas. Amet erat volutpat quisque odio purus feugiat. In gravida neque 
                  </p>
                </div>

                {/* Footer */}
                <div className="bg-[#5937E0] text-white text-center py-4">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gray-300 -mt-10">
                    <img src="/Logo (4).png" alt="" />
                  </div>
                  <p className="text-sm font-semibold">User Name</p>
                  <p className="text-xs opacity-80">Customer</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
