'use client'
import { Canvas } from '@react-three/fiber'
import {OrbitControls} from '@react-three/drei'
import MyAnimatedBox from './MyAnimatedBox'
import CameraDolly from './CameraDolly'

export default function Scene() {
  return (
    <div className='h-100' id="canvas-container">
      <Canvas>
        <CameraDolly/>
        <OrbitControls/>
        <ambientLight intensity={0.1} />
        <directionalLight color="red" position={[0, 0, 5]} />
        <MyAnimatedBox/>  
        </Canvas>
    </div>
  )
}