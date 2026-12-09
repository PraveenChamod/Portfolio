import "./App.css";
import React from "react";
import { useEffect } from "react";
import Lenis from "lenis";
import BackgroundAnimation from "./common/components/BackgroundAnimation";
import NavBar from "./common/components/NavBar";
import Page from "./features/page";

function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let lenis: Lenis | null = null;

    const updateLenis = () => {
      lenis?.destroy();
      lenis = reducedMotion.matches
        ? null
        : new Lenis({ autoRaf: true, anchors: true });
    };

    updateLenis();
    reducedMotion.addEventListener("change", updateLenis);

    return () => {
      reducedMotion.removeEventListener("change", updateLenis);
      lenis?.destroy();
    };
  }, []);

  return (
    <React.Fragment>
      <div className="h-full text-[#ffffff]">
        <BackgroundAnimation />
        <div className="relative z-10 flex flex-col h-full">
          <NavBar />
          <Page />
        </div>
      </div>
    </React.Fragment>
  );
}

export default App;
