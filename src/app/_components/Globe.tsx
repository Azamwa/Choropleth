"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

const Earth = () => {
	const dayMap = useLoader(TextureLoader, "/textures/earth-day.jpg");

	return (
		<mesh>
			<sphereGeometry args={[1, 64, 64]} />
			<meshStandardMaterial map={dayMap} />
		</mesh>
	);
};

export const Globe = () => {
	return (
		<Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
			<ambientLight intensity={2} />
			<directionalLight position={[5, 3, 5]} intensity={1.5} />
			<directionalLight position={[-5, -3, -5]} intensity={1} />
			<Earth />
			<OrbitControls enableZoom enableRotate enablePan={false} />
		</Canvas>
	);
};
