import * as THREE from 'three';
import { MaterialType } from './classes/material/material-class';
import { MeshType } from './classes/mesh/mesh';
import { GeometryType } from './classes/geometry/geometry-class';

export interface ThreeGroup {
  name: string;
  group?: THREE.Group;
}

export interface GroupData {
  name: string;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  positionX: number;
  positionY: number;
  positionZ: number;
  isAnimated: boolean;
  color?: string;
  eColor?: string;
  eIntensity: number;
  wireframe: boolean;
  animationRotationX: number;
  animationRotationY: number;
  animationRotationZ: number;
  animationOrbitXPosition: number;
  animationOrbitYPosition: number;
  animationOrbitZPosition: number;
  animationOrbitXRadius: number;
  animationOrbitYRadius: number;
  animationOrbitZRadius: number;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  material: MaterialType | '';
  mesh: MeshType | '';
  geometry: GeometryType | '';
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  cameraLaX: number;
  cameraLaY: number;
  cameraLaZ: number;
}

export interface SceneData {
  name: string;
  backgroundColor: string;
  cameras: CameraData[];
  selectedCamera: number;
}

export interface CameraData {
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  cameraLaX: number;
  cameraLaY: number;
  cameraLaZ: number;
}
