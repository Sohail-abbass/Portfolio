import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Skill from "./Components/Skills/Skill";
import Project from "./Components/Project/Project";
import ProjectDetail from "./Components/Project/ProjectDetail";
import { useState } from "react";
import Experience from "./Components/Experience/Experience";
import Contact from "./Components/Contact/Contact";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Define the main route for the home page */}
        <Route
          path="/"
          element={
            <>
              <About />
              <Hero />
              <Skill />
              {selectedProduct ? (
                <ProjectDetail
                  product={selectedProduct}
                  onBack={() => setSelectedProduct(null)}
                />
              ) : (
                <Project onProductClick={setSelectedProduct} />
              )}
              <Experience />
              <Contact />
            </>
          }
        />
        {/* Define separate routes for each component */}
        <Route path="/hero" element={<Hero />} />
        <Route path="/skill" element={<Skill />} />
        <Route path="/project" element={<Project />} />
        <Route path="/exp" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;