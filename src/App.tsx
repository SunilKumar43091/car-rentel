import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import VehiclePage from "./components/pages/VehiclePage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CarDetails from "./components/pages/CarDetails";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<VehiclePage />} />
        <Route path="/carDetails" element={<CarDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
