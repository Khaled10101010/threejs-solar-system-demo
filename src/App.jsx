import {Canvas} from "@react-three/fiber";
import Sun from "./components/sun.jsx";
import {OrbitControls} from "@react-three/drei";
import {useState} from "react";
import Planet from "./components/planet.jsx";
import * as THREE from "three";

function App() {

    const [elapsed, setElapsed] = useState(0);
    const [isPaused, setIsPaused] = useState(true);


    const planets = [
        { name: "Mercury", radius: 0.25, distance: 3, speed: 2.0 },
        { name: "Venus", radius: 0.45, distance: 4.5, speed: 1.6 },
        { name: "Earth", radius: 0.5, distance: 6, speed: 1.0 },
        { name: "Mars", radius: 0.35, distance: 8, speed: 0.8 },
        { name: "Jupiter", radius: 1.2, distance: 12, speed: 0.4 },
        { name: "Neptune", radius: 0.7, distance: 24, speed: 0.15 },
    ];

  return(
      <>
          <button onClick={() => setIsPaused((p) => !p)}>
              {isPaused ? "Resume" : "Pause"}
          </button>
          <Canvas camera={{ position: [0, 10, 20], fov: 45 }}>
              <ambientLight intensity={0.4}/>
              <directionalLight position={[5,5,5]} intensity={1.4}/>
              <Sun/>
              {planets.map((planet) => (
                  <Planet
                   key={planet.name}
                   name={planet.name}
                   radius={planet.radius}
                   distance={planet.distance}
                   speed={planet.speed}
                   elapsed={elapsed}
                   isPaused={isPaused}

                  />
              ))}
              <OrbitControls
                  enablePan={true}
                  enableRotate={true}
                  enableZoom={true}
                  panSpeed={2.5}
                  rotateSpeed={1.0}
                  zoomSpeed={1.0}
                  minDistance={2}
                  maxDistance={1000}
                  autoRotateSpeed={0.4}
              />
          </Canvas>
      </>
  )
}

export default App
