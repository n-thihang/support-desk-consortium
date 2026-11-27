import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DanangMap(props: any) {
  const { nodes, materials } = useGLTF('/danang-map.gltf')
  return (
    <group {...props} dispose={null}>
      {nodes.Curve && materials['SVGMat.072'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve as THREE.Mesh).geometry}
          material={materials['SVGMat.072']}
        />
      )}
      {nodes.Curve002 && materials['SVGMat.073'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve002 as THREE.Mesh).geometry}
          material={materials['SVGMat.073']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve003 && materials['SVGMat.074'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve003 as THREE.Mesh).geometry}
          material={materials['SVGMat.074']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve004 && materials['SVGMat.075'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve004 as THREE.Mesh).geometry}
          material={materials['SVGMat.075']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve005 && materials['SVGMat.076'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve005 as THREE.Mesh).geometry}
          material={materials['SVGMat.076']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve006 && materials['SVGMat.077'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve006 as THREE.Mesh).geometry}
          material={materials['SVGMat.077']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve007 && materials['SVGMat.078'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve007 as THREE.Mesh).geometry}
          material={materials['SVGMat.078']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve008 && materials['SVGMat.079'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve008 as THREE.Mesh).geometry}
          material={materials['SVGMat.079']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve009 && materials['SVGMat.080'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve009 as THREE.Mesh).geometry}
          material={materials['SVGMat.080']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve010 && materials['SVGMat.081'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve010 as THREE.Mesh).geometry}
          material={materials['SVGMat.081']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve011 && materials['SVGMat.082'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve011 as THREE.Mesh).geometry}
          material={materials['SVGMat.082']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve013 && materials['SVGMat.083'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve013 as THREE.Mesh).geometry}
          material={materials['SVGMat.083']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve014 && materials['SVGMat.084'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve014 as THREE.Mesh).geometry}
          material={materials['SVGMat.084']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve016 && materials['SVGMat.085'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve016 as THREE.Mesh).geometry}
          material={materials['SVGMat.085']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve017 && materials['SVGMat.086'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve017 as THREE.Mesh).geometry}
          material={materials['SVGMat.086']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve094 && materials['SVGMat.087'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve094 as THREE.Mesh).geometry}
          material={materials['SVGMat.087']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve095 && materials['SVGMat.088'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve095 as THREE.Mesh).geometry}
          material={materials['SVGMat.088']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
      {nodes.Curve096 && materials['SVGMat.089'] && (
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Curve096 as THREE.Mesh).geometry}
          material={materials['SVGMat.089']}
          rotation={[Math.PI / 2, 0, 0]}
        />
      )}
    </group>
  )
}

useGLTF.preload('/danang-map.gltf')
