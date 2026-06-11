import { Clock, Mail, MapPin, Phone } from "lucide-react";
import FormCar from "./FormCar";

export default function BookingSection() {
  return (
    <section className="px-4 md:px-10 py-10 max-w-7xl mx-auto">
      {/* Top Section */}
      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        {/* LEFT FORM */}
       <FormCar/>

        {/* RIGHT IMAGE */}
        <div className="lg:col-span-2 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
            alt="car"
            className="object-cover h-100 w-full"
          />
        </div>
      </div>

      {/* BOTTOM INFO */}
   <div className="max-w-7xl mx-auto px-4 mt-20 mb-10">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {/* Box 1 */}
    <div className="bg-white shadow-md rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
      <div className="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded-full flex-shrink-0">
        <MapPin className="w-5 h-5" />
      </div>
      <div>
        <p className="font-semibold">Address</p>
        <p className="text-gray-600 text-sm">Oxford Ave. Cary, NC 27511</p>
      </div>
    </div>

    {/* Box 2 */}
    <div className="bg-white shadow-md rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
      <div className="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded-full flex-shrink-0">
        <Mail className="w-5 h-5" />
      </div>
      <div>
        <p className="font-semibold">Email</p>
        <p className="text-gray-600 text-sm">nwigers@yahoo.com</p>
      </div>
    </div>

    {/* Box 3 */}
    <div className="bg-white shadow-md rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
      <div className="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded-full flex-shrink-0">
        <Phone className="w-5 h-5" />
      </div>
      <div>
        <p className="font-semibold">Phone</p>
        <p className="text-gray-600 text-sm">+537 547-6401</p>
      </div>
    </div>

    {/* Box 4 */}
    <div className="bg-white shadow-md rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
      <div className="bg-orange-500 text-white w-16 h-16 flex items-center justify-center rounded-full flex-shrink-0">
        <Clock className="w-5 h-5" />
      </div>
      <div>
        <p className="font-semibold">Opening hours</p>
        <p className="text-gray-600 text-sm">Sun-Mon: 10am - 10pm</p>
      </div>
    </div>

  </div>
</div>
    </section>
  );
}
