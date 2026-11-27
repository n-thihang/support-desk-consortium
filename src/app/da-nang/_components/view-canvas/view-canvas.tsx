'use client'

import { Canvas } from '@react-three/fiber'
import { View } from '@react-three/drei'
import * as THREE from 'three'
import { forwardRef } from 'react'

const ViewCanvas = forwardRef<HTMLCanvasElement, { customClass?: string }>(
  ({ customClass }, ref) => {
    // const [root, setRoot] = useState<HTMLElement | null>(null);

    // useEffect(() => {
    //   setRoot(document.body);
    // }, []);

    // if (!root) return null;
    // return createPortal(
    return (
      <Canvas
        ref={ref}
        className={customClass}
        // className="canvas-view"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: '#FFEDCF',
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          outputColorSpace: THREE.SRGBColorSpace,
          toneMapping: THREE.NoToneMapping,
          toneMappingExposure: 1,
        }}
        camera={{
          fov: 30,
        }}
      >
        {/* <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} /> */}

        <View.Port />
        {/* <OrbitControls /> */}
      </Canvas>
    )
  }
)

ViewCanvas.displayName = 'ViewCanvas'

export default ViewCanvas
