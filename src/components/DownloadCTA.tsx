export default function DownloadCTA() {
  return (
    <section className="bg-gray-100 px-6 py-16">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* ================= DOWNLOAD APP ================= */}
        <div className="grid lg:grid-cols-2  items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Download <br /> mobile app
            </h2>

            <p className="text-gray-500 text-sm mb-6 max-w-md">
            Imperdiet ut tristique viverra nunc. Ultrices orci vel auctor cursus turpis nibh placerat massa. Fermentum urna ut at et in. Turpis aliquet cras hendrerit enim condimentum. Condimentum interdum risus bibendum urna
            </p>

            {/* STORE BUTTONS */}
            <div className="flex gap-4">
              <img
                src="/App Store.svg"
                className="h-10"
              />
              <img
                src="/Google Play.svg"
                className="h-10"
              />
            </div>
          </div>

          {/* RIGHT PHONES */}
          <div className="relative">
            
            <img
              src="/apple.png"
            
            />
          </div>
        </div>

        {/* ================= CTA SECTION ================= */}
        <div className="relative rounded-[32px] overflow-hidden px-6 py-14 text-white"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
          }}
        >

          {/* BG CAR SHAPE */}
          <div className="absolute right-10  top-5 opacity-20 text-[200px]">
        <img src="/cars.png" alt="" />
          </div>

          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Enjoy every mile with <br /> adorable companionship.
            </h2>

            <p className="text-sm text-gray-200 mb-6">
              Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien
              bibendum ullamcorper in.
            </p>

            {/* SEARCH BAR */}
            <div className="flex bg-white rounded-xl overflow-hidden w-full max-w-md">
              <input
                type="text"
                placeholder="City"
                className="flex-1 px-4 py-3 text-gray-700 outline-none"
              />
              <button className="bg-orange-500 px-6 text-white font-medium">
                Search
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}