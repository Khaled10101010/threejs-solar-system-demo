import React from 'react'
import {useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";

const Sun = () => {
    const sunTexture= useLoader(TextureLoader,'/texture/sun.jpg')

    return (
        <mesh >
            <sphereGeometry args={[1.5,32,32]} />
            <meshBasicMaterial map={sunTexture}/>
        </mesh>
    );
}
export default Sun
