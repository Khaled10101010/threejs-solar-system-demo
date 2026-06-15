import React, {useRef} from 'react'
import {useFrame, useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";

const Planet = ({name,distance,speed,elapsed,isPaused,radius}) => {

    const planetTexture = useLoader(TextureLoader,`/texture/${name.toLowerCase()}.jpg`);
    const meshRef = useRef();

    useFrame((state,delta)=>{
        if (isPaused) return;
        meshRef.current.rotation.y += delta * distance;

        const angle =elapsed *speed;
        meshRef.current.position.x += Math.sin(angle) * distance;
        meshRef.current.position.z += Math.cos(angle) * distance;
    })
    return (
        <mesh ref={meshRef}  position={[distance, 0, 0]}>
            <sphereGeometry args={[radius,32,32]} />
            <meshStandardMaterial map={planetTexture}/>
        </mesh>
    )
}
export default Planet
