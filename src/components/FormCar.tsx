import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FormCar() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    carType: "",
    rental: "",
    returnPlace: "",
    pickup: "",
    drop: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Booking Successful ✅");
    navigate("/vehicles");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <select
        name="carType"
        value={formData.carType}
        onChange={handleChange}
        className="w-full p-3 rounded-xl bg-gray-100 text-sm outline-none"
      >
        <option value="">Car type</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
      </select>

      <select
        name="rental"
        value={formData.rental}
        onChange={handleChange}
        className="w-full p-3 rounded-xl bg-gray-100 text-sm outline-none"
      >
        <option value="">Place of rental</option>
        <option value="Delhi">Delhi</option>
      </select>

      <select
        name="returnPlace"
        value={formData.returnPlace}
        onChange={handleChange}
        className="w-full p-3 rounded-xl bg-gray-100 text-sm outline-none"
      >
        <option value="">Place of return</option>
        <option value="Delhi">Delhi</option>
      </select>

      <input
        type="date"
        name="pickup"
        value={formData.pickup}
        onChange={handleChange}
        className="w-full p-3 rounded-xl bg-gray-100 text-sm outline-none"
      />

      <input
        type="date"
        name="drop"
        value={formData.drop}
        onChange={handleChange}
        className="w-full p-3 rounded-xl bg-gray-100 text-sm outline-none"
      />

      <button
        type="submit"
        className="w-full cursor-pointer bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-medium mt-2"
      >
        Book now
      </button>
    </form>
  );
}