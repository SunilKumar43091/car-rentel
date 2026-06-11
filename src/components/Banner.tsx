import FormCar from "./FormCar";

export default function Banner() {
  return (
    <section
      className="py-6 max-w-7xl mx-auto px-4 md:px-6"
      style={{
        backgroundImage: 'url("/banner.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between rounded-[32px] px-4 md:px-12 py-10 md:py-14 relative overflow-hidden">
        
        {/* LEFT TEXT */}
        <div className="relative z-10 text-white w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-snug mb-6">
            Experience the road <br /> like never before
          </h1>

          <p className="text-sm md:text-base text-gray-200 mb-8 max-w-md mx-auto lg:mx-0">
            Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper
          </p>

          <button className="bg-orange-500 hover:bg-orange-600 cursor-pointer transition px-7 py-3 rounded-xl font-medium shadow-md">
            View all cars
          </button>
        </div>

        {/* RIGHT FORM */}
        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-md mb-10 lg:mb-0">
          <h3 className="text-xl font-semibold mb-6 text-gray-800 text-center">
            Book your car
          </h3>

          <FormCar />
        </div>

        {/* BLUR CAR IMAGE */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[320px] md:w-[420px] opacity-40 blur-2xl hidden lg:block z-0">
          <img
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
            alt="car"
            className="w-full"
          />
        </div>

      </div>
    </section>
  );
}