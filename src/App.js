import React from "react";
import Banner from "./components/Banner";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <h1>My React SPA</h1>
      <Banner />
      <About />
      <Services />
      <Contact />
    </div>
  );
}

export default App;
