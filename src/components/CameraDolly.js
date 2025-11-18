import { useFrame } from '@react-three/fiber'
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export default function CameraDolly() {
  const { camera } = useThree()
  useEffect(()=> {
    camera.position.z = 10
  })
      useFrame(({clock}) => {
        if (camera.position.z>5) {
           camera.position.z =10 - clock.elapsedTime*2
        }
        
      })

    return (null)
}
