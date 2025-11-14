import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <BrowserRouter>
      <div
        className={`min-h-screen transition ${
          theme === "dark" ? "bg-neutral-900 text-white" : "bg-gray-300 text-black"
        }`}
      >
        <Navbar />
        <main className="max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
