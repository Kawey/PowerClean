import { useFrame } from '@react-three/fiber'
import React from 'react'

import { useControls } from 'leva'

export default function MyAnimatedBox() {
    const myMesh = React.useRef()

    const { speed } = useControls({
      speed: {
        value: 1,
        min: 0,
        max: 10,
        step: 0.2,
      },
    })

        const { rotateY } = useControls({
      rotateY: {
        value: 1,
        min: 0,
        max: 10,
        step: 0.2,
      },
    })

    const colors = useControls({
      myFooColor: '#fff',
      myBarColor: { r: 200, b: 125, g: 106, a: 0.4 },
    })

  useFrame(({clock}) => {
    myMesh.current.rotation.x = Math.cos(clock.elapsedTime)*speed
    myMesh.current.rotation.y = clock.elapsedTime*rotateY
    myMesh.current.rotation.z = clock.elapsedTime/4
  })

  return (
    <>
    <mesh ref={myMesh}>
      <boxGeometry />
      <meshBasicMaterial color={colors.myFooColor} />
    </mesh>
    <mesh >
      <planeGeometry />
      <meshBasicMaterial color={colors.myBarColor} />
    </mesh>
    </>
  )
}