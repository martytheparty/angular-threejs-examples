import { 
  signal,
  Injectable,
  WritableSignal
} from '@angular/core';
import { CameraData, GroupData, ThreeGroup } from '../interfaces';
import { MaterialType } from '../classes/material/material-class';
import { MeshType } from '../classes/mesh/mesh';
import { GeometryType } from '../classes/geometry/geometry-class';

@Injectable({
  providedIn: 'root',
})
export class ControlsService {
  groupName: WritableSignal<string> = signal<string>("");

  selectWireframe: WritableSignal<boolean> = signal<boolean>(false);

  ambientLightIntensity: WritableSignal<number> = signal<number>(1);
  ambientLightColor: WritableSignal<string> = signal<string>("#FFFFFF");
  sceneColor: WritableSignal<string> = signal<string>("#FFFFFF");

  x: WritableSignal<number> = signal<number>(0);
  y: WritableSignal<number> = signal<number>(0);
  z: WritableSignal<number> = signal<number>(0);

  animationRotationX: WritableSignal<number> = signal<number>(0);
  animationRotationY: WritableSignal<number> = signal<number>(0);
  animationRotationZ: WritableSignal<number> = signal<number>(0);

  xPosition: WritableSignal<number> = signal<number>(0);
  yPosition: WritableSignal<number> = signal<number>(0);
  zPosition: WritableSignal<number> = signal<number>(0);

  rColor: WritableSignal<number> = signal<number>(0);
  gColor: WritableSignal<number> = signal<number>(0);
  bColor: WritableSignal<number> = signal<number>(0);

  erColor: WritableSignal<number> = signal<number>(0);
  egColor: WritableSignal<number> = signal<number>(0);
  ebColor: WritableSignal<number> = signal<number>(0);
  eIntensity: WritableSignal<number> = signal<number>(0);
  roughness: WritableSignal<number> = signal<number>(0);
  metalness: WritableSignal<number> = signal<number>(0);
  clearcoat: WritableSignal<number> = signal<number>(0);
  clearcoatRoughness: WritableSignal<number> = signal<number>(0);

  selected: WritableSignal<'x'|'y'|'z'> = signal<'x'|'y'|'z'>('x');
  selectedPosition: WritableSignal<'x'|'y'|'z'> = signal<'x'|'y'|'z'>('x');
  selectedColorPosition: WritableSignal<'r'|'g'|'b'> = signal<'r'|'g'|'b'>('r');

  selectedAttribute: WritableSignal<'rotation'|'position'|'color'> = signal<'rotation'|'position'>('rotation');

  selectedMeshSignal: WritableSignal<MeshType | ""> = signal<string>("");

  selectedMaterialSignal: WritableSignal<MaterialType | ""> = signal<MaterialType | "">("");
  selectedGeometrySignal: WritableSignal<GeometryType | ""> = signal<GeometryType | "">("");

  groups: WritableSignal<ThreeGroup[]> = signal<ThreeGroup[]>([]);

  cameraXPosition: WritableSignal<number> = signal<number>(0);
  cameraYPosition: WritableSignal<number> = signal<number>(0);
  cameraZPosition: WritableSignal<number> = signal<number>(5);

  cameraLaXPosition: WritableSignal<number> = signal<number>(0);
  cameraLaYPosition: WritableSignal<number> = signal<number>(0);
  cameraLaZPosition: WritableSignal<number> = signal<number>(0);

  cameraSelectedIndex: WritableSignal<number> = signal<number>(0);

  cameras: WritableSignal<CameraData[]> = signal<CameraData[]>(
    [
      {
        cameraLaX: 0,
        cameraLaY: 0,
        cameraLaZ: 0,
        cameraX: 0,
        cameraY: 0,
        cameraZ: 5
      }
    ]
  );

  animationXFocalPoint: WritableSignal<number> = signal<number>(0);
  animationYFocalPoint: WritableSignal<number> = signal<number>(0);
  animationZFocalPoint: WritableSignal<number> = signal<number>(0);
  animationXRadius: WritableSignal<number> = signal<number>(0);
  animationYRadius: WritableSignal<number> = signal<number>(0);
  animationZRadius: WritableSignal<number> = signal<number>(0);

  reset(userData: GroupData): void {
    this.groupName.set(userData.name);
    this.selectedMeshSignal.set(userData.mesh);
    this.selectedMaterialSignal.set(userData.material);
    this.selectedGeometrySignal.set(userData.geometry);
    this.x.set(userData.rotationX);
    this.y.set(userData.rotationY);
    this.z.set(userData.rotationZ);
    this.xPosition.set(userData.positionX);
    this.yPosition.set(userData.positionY);
    this.zPosition.set(userData.positionZ);
    if (userData.color) {
      let color = userData.color as string;

      if (color.length !== 7) {
        color = "#FFFFFF";
      }
      
      this.rColor.set(parseInt(color.substring(1,3),16));
      this.gColor.set(parseInt(color.substring(3,5),16));
      this.bColor.set(parseInt(color.substring(5,7),16));
    }

    if (userData.eColor) {
      let eColor = userData.eColor as string;

      if (eColor.length !== 7) {
        eColor = "#FFFFFF";
      }
      
      this.erColor.set(parseInt(eColor.substring(1,3),16));
      this.egColor.set(parseInt(eColor.substring(3,5),16));
      this.ebColor.set(parseInt(eColor.substring(5,7),16));
    }

    this.eIntensity.set(userData.eIntensity);
    this.roughness.set(userData.roughness);
    this.metalness.set(userData.metalness);
    this.clearcoat.set(userData.clearcoat);
    this.clearcoatRoughness.set(userData.clearcoatRoughness);
    this.animationRotationX.set(userData.animationRotationX);
    this.animationRotationY.set(userData.animationRotationY);
    this.animationRotationZ.set(userData.animationRotationZ);
    this.animationXRadius.set(userData.animationRotationX);
    this.animationYRadius.set(userData.animationRotationY);
    this.animationZRadius.set(userData.animationRotationZ);
    this.animationXFocalPoint.set(userData.animationOrbitXPosition);
    this.animationYFocalPoint.set(userData.animationOrbitYPosition);
    this.animationZFocalPoint.set(userData.animationOrbitZPosition);
    this.animationYRadius.set(userData.animationRotationY);
    this.animationZRadius.set(userData.animationRotationZ);

    this.selectWireframe.set(userData.wireframe);
    this.setCameraXPosition(userData.cameraX);
    this.setCameraYPosition(userData.cameraY);
    this.setCameraZPosition(userData.cameraZ);
    this.setCameraLaXPosition(userData.cameraLaX);
    this.setCameraLaYPosition(userData.cameraLaY);
    this.setCameraLaZPosition(userData.cameraLaZ);
  }

  setSelectedMesh(meshName: string): void {
    this.selectedMeshSignal.set(meshName);
    // geometry makes no sense at this point
    this.selectedGeometrySignal.set("");
  }

  setSelectedGeometry(geometry: GeometryType): void {
    this.selectedGeometrySignal.set(geometry);
    // mesh makes no sense at this point
    this.selectedMeshSignal.set("");
  }

  setSelectedMaterial(materialName: MaterialType): void {
    this.selectedMaterialSignal.set(materialName);
  }

  setSelectedAttribute(attribute: 'rotation'|'position'|'color'): void {
    this.selectedAttribute.set(attribute);
  }

  setX(newX: number): void {
    this.x.set(newX);
  }

  setY(y: number): void {
    this.y.set(y);
  }

  setZ(z: number): void {
    this.z.set(z);
  }

  setAnimationX(newX: number): void {
    this.animationRotationX.set(newX);
  }

  setAnimationY(y: number): void {
    this.animationRotationY.set(y);
  }

  setAnimationZ(z: number): void {
    this.animationRotationZ.set(z);
  }

  setXPosition(newX: number): void {
    this.xPosition.set(newX);
  }

  setYPosition(y: number): void {
    this.yPosition.set(y);
  }

  setZPosition(z: number): void {
    this.zPosition.set(z);
  }

  setSelected(selected: 'x'|'y'|'z'): void {
    this.selected.set(selected);
  }

  setSelectedPosition(selected: 'x'|'y'|'z'): void {
    this.selectedPosition.set(selected);
  }

  setSelectedColorPosition(selected: 'r'|'g'|'b'): void {
    this.selectedColorPosition.set(selected);
  }

  setAmbientLightIntensity(intensity: number): void {
    this.ambientLightIntensity.set(intensity);
  }

  setAmbientLightColor(color: string): void {
    this.ambientLightColor.set(color);
  }

  setSceneColor(color: string): void {
    this.sceneColor.set(color);
  }

  setRColor(color: number): void {
    this.rColor.set(color);
  }

  setGColor(color: number): void {
    this.gColor.set(color);
  }

  setBColor(color: number): void {
    this.bColor.set(color);
  }

  setERColor(color: number): void {
    this.erColor.set(color);
  }

  setEGColor(color: number): void {
    this.egColor.set(color);
  }

  setEBColor(color: number): void {
    this.ebColor.set(color);
  }

  setEIntensity(intensity: number): void {
    this.eIntensity.set(intensity);
  }

  setRoughness(roughness: number): void {
    this.roughness.set(roughness);
  }

  setMetalness(metalness: number): void {
    this.metalness.set(metalness);
  }

  setClearcoat(clearcoat: number): void {
    this.clearcoat.set(clearcoat);
  }

  setClearcoatRoughness(clearcoatRoughness: number): void {
    this.clearcoatRoughness.set(clearcoatRoughness);
  }

  setMaterial(material: MaterialType): void {
    this.selectedMaterialSignal.set(material);
  }

  setCameraXPosition(position: number): void {
    this.cameraXPosition.set(position);
  }

  setCameraYPosition(position: number): void {
    this.cameraYPosition.set(position);
  }

  setCameraZPosition(position: number): void {
    this.cameraZPosition.set(position);
  }

  setCameraLaXPosition(position: number): void {
    this.cameraLaXPosition.set(position);
  }

  setCameraLaYPosition(position: number): void {
    this.cameraLaYPosition.set(position);
  }

  setCameraLaZPosition(position: number): void {
    this.cameraLaZPosition.set(position);
  }

  setCameras(cameras: CameraData[]): void {
    if (cameras?.length > 0) {
        this.cameras.set([...cameras]);
    }

  }

  setSelectedCamera(index: number): void {
    this.cameraSelectedIndex.set(index);
  }

  addDefaultCamera() {
    let cameras = this.cameras();
    const camera: CameraData =       {
        cameraLaX: 0,
        cameraLaY: 0,
        cameraLaZ: 0,
        cameraX: 0,
        cameraY: 0,
        cameraZ: 5
      };
      cameras = [...cameras, camera];
      this.setCameras(cameras);
  }

  setAnimationXFocalPoint(position: number): void  {
    this.animationXFocalPoint.set(position);
  }

  setAnimationYFocalPoint(position: number): void  {
    this.animationYFocalPoint.set(position);
  }

  setAnimationZFocalPoint(position: number): void  {
    this.animationZFocalPoint.set(position);
  }

  setAnimationXRadius(position: number): void  {
    this.animationXRadius.set(position);
  }

  setAnimationYRadius(position: number): void  {
    this.animationYRadius.set(position);
  }
  
  setAnimationZRadius(position: number): void  {
    this.animationZRadius.set(position);
  }

}
