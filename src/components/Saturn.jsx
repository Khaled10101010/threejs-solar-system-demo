import React, {useRef} from 'react'
import {useFrame, useLoader} from "@react-three/fiber";
import {TextureLoader} from "three";
import * as THREE from "three";

const Saturn = ({elapsed, isPaused }) => {
    const saturnTexture = useLoader(TextureLoader,`/texture/saturn.jpg`);
    const ringTexture = useLoader(TextureLoader,'/texture/saturn_ring.png');
    const groupRef = useRef();

    useFrame((state,delta)=>{
        if (isPaused) return;

        groupRef.current.rotation.y += delta * 0.8;

        const angle =elapsed *0.3;
        groupRef.current.position.x = Math.sin(angle) * 16;
        groupRef.current.position.z = Math.cos(angle) * 16;
    })

    return (
        <group ref={groupRef}>
            <mesh>
                <sphereGeometry args={[1.0, 32, 32]} />
                <meshStandardMaterial map={saturnTexture} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.2, 2.0, 64]} />
                <meshStandardMaterial
                    map={ringTexture}
                     transparent={true}
                />

            </mesh>
        </group>
    )
}
export default Saturn
