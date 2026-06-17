import "./App.css";
import { useEffect, useState } from "react";

import LoadingScreen from "./components/LoadingScreen";
import FloatingHearts from "./components/FloatingHearts";

import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import Countdown from "./components/Countdown";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import Surprise from "./components/Surprise";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <FloatingHearts />

      <Hero />

      <Timeline />

      <Countdown />

      <Gallery />

      <Letter />

      <Surprise />

      <Footer />
    </>
  );
}

export default App;