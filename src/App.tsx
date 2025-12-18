import { useState, useEffect } from "react";
import "./index.css";

export function App() {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;

  return (
    <svg
      className="fixed inset-0 w-screen h-screen"
      viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#f0f0f0", stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width={dimensions.width} height={dimensions.height} fill="url(#bgGradient)" />
      
      {/* Centered Circle - Entry Point */}
      <circle
        cx={centerX}
        cy={centerY}
        r="75"
        fill="#ffffff"
        stroke="#cccccc"
        strokeWidth="2"
        style={{ cursor: "pointer" }}
      />
    </svg>
  );
}

export default App;
