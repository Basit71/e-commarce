import React from "react";
import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import Cards from "./pages/Cards";
import Footer from "./pages/Footer";


function App() {
  return (
 <>
 <Navbar />
<main className="pt-20">
<Home />
<Cards />
</main>
<Footer />
 </>
  );
}

export default App;
