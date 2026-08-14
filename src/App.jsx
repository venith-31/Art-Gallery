import "./App.css";
import React from "react";
import GallerySplash from "./Frontend/GallerySplash";
import Home from "./Frontend/Home";
import Things from "./Frontend/Things";
import OurPromise from "./Frontend/OurPromise";
import Footer from "./Frontend/Footer";

function App() {
  return (
    <>
      <GallerySplash />
      <Home />
      <Things />
      <OurPromise />
      <Footer />
    </>
  );
}

export default App;