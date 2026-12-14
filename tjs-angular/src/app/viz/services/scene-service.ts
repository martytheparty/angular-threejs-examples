import * as THREE from 'three';
import {
    Service,
    inject,
    effect
} from '@angular/core';
import { MeshClass } from '../classes/mesh/mesh';
import { LightClass } from '../classes/light/light-class';
import { VizAnimation } from '../classes/viz.animation.class';
import { ControlsService } from './controls-service';
import { CameraData, GroupData, SceneData, ThreeGroup } from '../interfaces';
import { ClockService } from './clock-service';
import { MaterialClass, MaterialType } from '../classes/material/material-class';
import { ImportService } from './import-service';
import { GeometryClass, GeometryType } from '../classes/geometry/geometry-class';

@Service()
export class SceneService {
    animationCount = 0;
    selectedGroup: undefined | ThreeGroup;
    currentMesh: string = "";
    currentMaterial: MaterialType | "" = "";
    currentGeometry: GeometryType | "" = "";
    allGroups: ThreeGroup[] = [];
    controlsService: ControlsService = inject(ControlsService);
    clockService: ClockService = inject(ClockService);
    importService: ImportService = inject(ImportService);

    width = window.innerWidth;
    height = window.innerHeight;

    renderer = new THREE.WebGLRenderer({ antialias: true });
    scene: THREE.Scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(70, this.width / this.height, 0.01, 1000);

    lightClass: LightClass = new LightClass();
    meshClass: MeshClass = new MeshClass();
    materialClass: MaterialClass = new MaterialClass();
    meshes: THREE.Mesh[] = [];
    lights: THREE.Light[] = [];
    materials: THREE.Material[] = [];
    ambientLight: THREE.AmbientLight = this.lightClass.getAmbientLight("#FFFFFF", 1);


    constructor() {
        const camera: CameraData = this.getCurrentCamera();
        this.updateLookup(camera);

        this.renderer.setSize(this.width, this.height);
        this.initializeAnimation();
        this.scene.add(this.ambientLight);

        effect(
            () => {
                this.signalHandler();
            }
        );
    }

    signalHandler() {
                this.controlsService.selectedMeshSignal();

                this.controlsService.selectWireframe();
                this.controlsService.x();
                this.controlsService.y();                
                this.controlsService.z();
                this.controlsService.animationRotationX();
                this.controlsService.animationRotationY();                
                this.controlsService.animationRotationZ();
                this.controlsService.xPosition();
                this.controlsService.yPosition();
                this.controlsService.zPosition();
                this.controlsService.rColor();
                this.controlsService.gColor();
                this.controlsService.bColor();
                this.controlsService.erColor();
                this.controlsService.egColor();
                this.controlsService.ebColor();
                this.controlsService.eIntensity();
                this.controlsService.roughness();
                this.controlsService.metalness();
                this.controlsService.selectedMaterialSignal();
                this.controlsService.selectedGeometrySignal();
                this.controlsService.cameraXPosition();
                this.controlsService.cameraYPosition();
                this.controlsService.cameraZPosition();
                this.controlsService.cameraSelectedIndex();

                this.updateSelectedMesh();
                this.updateSelectedMaterial();
            
                this.updateSelectedGroup();
                this.updateCamera();

                this.ambientLight.intensity = this.controlsService.ambientLightIntensity();
                const color: THREE.Color =  new THREE.Color(this.controlsService.ambientLightColor());
                this.ambientLight.color = color;

                // this was changed from renderer to scene so the color would persist after scene exports
                //this.renderer.setClearColor(this.controlsService.sceneColor()); 
                this.scene.background = new THREE.Color(this.controlsService.sceneColor());
                this.setSceneData();
    }

    setSceneData(): void {
        const sceneData: SceneData = {
            name: "Simple ThreeJS Scene",
            backgroundColor: this.controlsService.sceneColor(),
            cameras: this.controlsService.cameras(),
            selectedCamera: this.controlsService.cameraSelectedIndex(),
        }

        this.scene.userData = sceneData;
    }

    updateCamera(): void {
        const camera: CameraData = this.getCurrentCamera();
        if (camera) {
            this.camera.position.x = camera.cameraX;
            this.camera.position.y = camera.cameraY;
            this.camera.position.z = camera.cameraZ;
            this.updateLookup(camera);
        }
    }

    getCurrentCamera(): CameraData {
        const selectedCameraIndex = this.controlsService.cameraSelectedIndex();
        const cameras: CameraData[] = this.controlsService.cameras();
        const camera: CameraData = cameras[selectedCameraIndex];
        return camera;
    }

    updateSelectedMaterial(): void {
        if (
            this.currentMaterial != this.controlsService.selectedMaterialSignal()
            || this.currentGeometry != this.controlsService.selectedGeometrySignal()
        ) {
            this.currentMaterial = this.controlsService.selectedMaterialSignal();
            this.currentGeometry = this.controlsService.selectedGeometrySignal();
            const group = this.selectedGroup?.group;
            if (group) {
                const materialFunction = MaterialClass.getMaterialFunction(this.currentMaterial);
                const material = materialFunction();
                const mesh: THREE.Mesh = group.children[0] as THREE.Mesh;

                mesh.material = material;
                if (this.currentGeometry !== "") {
                    const geometry = GeometryClass.getGeometryFunction(this.currentGeometry);
                    mesh.geometry = geometry();
                }
             }
        }
    }

    updateSelectedMesh(): void {
        if (this.currentMesh !== this.controlsService.selectedMeshSignal()) {
            this.currentMesh = this.controlsService.selectedMeshSignal();
            const group = this.selectedGroup?.group;

            if (group && this.currentMesh) {
                const meshFunction = this.meshClass.getMeshFunction(this.currentMesh);
                const mesh = meshFunction();
                group.remove(group.children[0]);
                group.add(mesh);
            }
        }
    }

    updateSelectedGroup(): void {
        if(this.selectedGroup && this.selectedGroup.group) {
            let name = this.selectedGroup.group.userData['name'] ;
            const currentData: GroupData = {
                name,
                mesh: this.controlsService.selectedMeshSignal(),
                geometry: this.controlsService.selectedGeometrySignal(),
                material: this.controlsService.selectedMaterialSignal(),
                rotateX: this.controlsService.x(),
                rotateY: this.controlsService.y(),
                rotateZ: this.controlsService.z(),
                rotationX: this.controlsService.animationRotationX(),
                rotationY: this.controlsService.animationRotationY(),
                rotationZ: this.controlsService.animationRotationZ(),
                positionX: this.controlsService.xPosition(),
                positionY: this.controlsService.yPosition(),
                positionZ: this.controlsService.zPosition(),
                isAnimated: this.selectedGroup.group.userData['isAnimated'],
                color: `#${this.toHex(this.controlsService.rColor())}${this.toHex(this.controlsService.gColor())}${this.toHex(this.controlsService.bColor())}`,
                eColor: `#${this.toHex(this.controlsService.erColor())}${this.toHex(this.controlsService.egColor())}${this.toHex(this.controlsService.ebColor())}`,
                eIntensity: this.controlsService.eIntensity(),
                roughness: this.controlsService.roughness(),
                metalness: this.controlsService.metalness(),
                clearcoat: this.controlsService.clearcoat(),
                clearcoatRoughness: this.controlsService.clearcoatRoughness(),
                wireframe: this.controlsService.selectWireframe(),
                animationRotationX: this.controlsService.animationRotationX(),
                animationRotationY: this.controlsService.animationRotationY(),
                animationRotationZ: this.controlsService.animationRotationZ(),
                animationOrbitXPosition: this.controlsService.animationXFocalPoint(),
                animationOrbitYPosition: this.controlsService.animationYFocalPoint(),
                animationOrbitZPosition: this.controlsService.animationZFocalPoint(),
                animationOrbitXRadius: this.controlsService.animationXRadius(),
                animationOrbitYRadius: this.controlsService.animationYRadius(),
                animationOrbitZRadius: this.controlsService.animationZRadius(),
                cameraX: this.controlsService.cameraXPosition(),
                cameraY: this.controlsService.cameraYPosition(),
                cameraZ: this.controlsService.cameraZPosition(),
                cameraLaX: this.controlsService.cameraLaXPosition(),
                cameraLaY: this.controlsService.cameraLaYPosition(),
                cameraLaZ: this.controlsService.cameraLaZPosition(),
            } 
            this.selectedGroup.group.userData = currentData;
        }
    }

    toHex(value: number): string {
        return value.toString(16).padStart(2, '0');
    }

    setSelectedGroup(threeGroup: ThreeGroup): void {
        this.selectedGroup = threeGroup;
        const group = threeGroup.group;
        if (group) {
            const data: GroupData = group.userData as GroupData;
            this.controlsService.reset(data);
        }

    }

    addGroup(group: ThreeGroup): void {
        this.allGroups.push(group);
    }

    deleteGroup(group: ThreeGroup): void {
        this.allGroups = this.allGroups.filter( 
            (threeGroup: ThreeGroup) => {
                return threeGroup !== group
            } 
        );
        if (group.group) {
            this.scene.remove(group.group);
        }

        if (this.selectedGroup === group){
            this.selectedGroup = undefined;
        }
    }

    addDefaultGroup(name: string = ""): THREE.Group {
        const group = new THREE.Group();
        const star = this.meshClass.getStarMesh();
        const groupData: GroupData = {
            name,
            mesh: "star",
            material: 'phong',
            geometry: '',
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            positionX: 0,
            positionY: 0,
            positionZ: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            isAnimated: false,
            eIntensity: 1,
            roughness: 0,
            metalness: 0,
            clearcoat: 0,
            clearcoatRoughness: 0,
            color: "#00FF00",
            eColor: "#00FF00",
            wireframe: false,
            animationRotationX: 0,
            animationRotationY: 0,
            animationRotationZ: 0,
            animationOrbitXPosition: 0,
            animationOrbitYPosition: 0,
            animationOrbitZPosition: 0,
            animationOrbitXRadius: 0,
            animationOrbitYRadius: 0,
            animationOrbitZRadius: 0,
            cameraX: 0,
            cameraY: 0,
            cameraZ: 5,
            cameraLaX: 0,
            cameraLaY: 0,
            cameraLaZ: 0,
        };

        group.userData = groupData;
        group.add(star);
        this.scene.add(group);
        this.meshes.push(star);

        return group;
    }

    addDefaultLightGroup(name: string = ""): THREE.Group {
        const group = new THREE.Group();
        const light = LightClass.getPointLight();
        //const star = this.meshClass.getStarMesh();
        const groupData: GroupData = {
            name,
            mesh: "star",
            material: 'phong',
            geometry: '',
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            positionX: 0,
            positionY: 0,
            positionZ: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            isAnimated: false,
            eIntensity: 1,
            roughness: 0,
            metalness: 0,
            clearcoat: 0,
            clearcoatRoughness: 0,
            color: "#00FF00",
            eColor: "#00FF00",
            wireframe: false,
            animationRotationX: 0,
            animationRotationY: 0,
            animationRotationZ: 0,
            animationOrbitXPosition: 0,
            animationOrbitYPosition: 0,
            animationOrbitZPosition: 0,
            animationOrbitXRadius: 0,
            animationOrbitYRadius: 0,
            animationOrbitZRadius: 0,
            cameraX: 0,
            cameraY: 0,
            cameraZ: 5,
            cameraLaX: 0,
            cameraLaY: 0,
            cameraLaZ: 0,
        };

        group.userData = groupData;
        group.add(light);
        this.scene.add(group);
        this.lights.push(light);

        return group;
    }

    addGroupForMesh(name: string = "", mesh: THREE.Mesh): THREE.Group {

        // fits the mesh into a 3x3 box
        GeometryClass.scaleToFit(mesh,3);
        GeometryClass.center(mesh);

        const group = new THREE.Group();
        const groupData: GroupData = {
            name,
            mesh: "star",
            material: 'phong',
            geometry: "",
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            positionX: 0,
            positionY: 0,
            positionZ: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            isAnimated: false,
            eIntensity: 1,
            roughness: 0,
            metalness: 0,
            clearcoat: 0,
            clearcoatRoughness: 0,
            color: "#FF0000",
            eColor: "#FF0000",
            wireframe: false,
            animationRotationX: 0,
            animationRotationY: 0,
            animationRotationZ: 0,
            cameraX: 0,
            cameraY: 0,
            cameraZ: 5,
            cameraLaX: 0,
            cameraLaY: 0,
            cameraLaZ: 5,
            animationOrbitXPosition: 0,
            animationOrbitYPosition: 0,
            animationOrbitZPosition: 0,
            animationOrbitXRadius: 0,
            animationOrbitYRadius: 0,
            animationOrbitZRadius: 0,

        };

        group.userData = groupData;
        group.add(mesh);
        this.scene.add(group);

        this.meshes.push(mesh);

        return group;
    }

    addImportedGroup(group: THREE.Group): THREE.Group {
        this.scene.add(group);
        console.log(group);

        group.traverse((object) => {
            if (object instanceof THREE.Mesh) {
                this.meshes.push(object);
            }
        });

        return group;
    }

    initializeAnimation(): void {
            this.renderer.setAnimationLoop((time: number) => {
            this.allGroups.forEach(
                (listGroupItem: ThreeGroup) => {
                    const currentGroup: THREE.Group | undefined = listGroupItem.group;
                        if (currentGroup) {
                            currentGroup.userData['isAnimated'] = true;
                            this.animationCount++;
                            const animation = new VizAnimation(
                                currentGroup,
                                this.clockService
                            );
                            animation.setRotationXSpeed(currentGroup.userData['rotationX']);
                            animation.setRotationYSpeed(currentGroup.userData['rotationY']);
                            animation.setRotationZSpeed(currentGroup.userData['rotationZ']);

                            // animation.setXPosition(currentGroup.userData['positionX']);
                            // animation.setYPosition(currentGroup.userData['positionY']);
                            // animation.setZPosition(currentGroup.userData['positionZ']);
                            const mesh = currentGroup.children[0] as THREE.Mesh;

                            if (mesh.type === 'Mesh') {
                                this.handleMesh(mesh, currentGroup);
                            }
                            animation.animate(time);
                        } 
                }
            );

      this.renderer.render(this.scene, this.camera);
    });

    }

    handleMesh(mesh: THREE.Mesh, currentGroup: THREE.Group): void {
                            const material: THREE.Material | THREE.Material[] = mesh.material;

                            if (Array.isArray(material)) {
                                material.forEach(m => { 
                                    const materialItem = m as any;
                                    if (currentGroup.userData['color']) {
                                        materialItem.color.set(currentGroup.userData['color']);
                                    }
                                    if (currentGroup.userData['eColor']) {
                                        materialItem.emissive.set(currentGroup.userData['eColor']);
                                    }
                                });
                            } else {
                                const materialItem = material as any;
                                if (
                                    materialItem.color // throws an error for normal because it does not have a color 
                                    && 
                                    currentGroup.userData['color']
                                ) {
                                    materialItem.color.set(currentGroup.userData['color']);
                                }

                                if (currentGroup.userData['eColor'] && materialItem.emissive !== undefined) {
                                    materialItem.emissive.set(currentGroup.userData['eColor']);
                                }

                                if (currentGroup.userData['eIntensity'] && materialItem.emissiveIntensity !== undefined) {
                                    materialItem.emissiveIntensity = currentGroup.userData['eIntensity'];
                                }

                                if (currentGroup.userData['roughness'] && materialItem.roughness !== undefined) {
                                    materialItem.roughness = currentGroup.userData['roughness'];
                                }

                                if (currentGroup.userData['metalness'] && materialItem.metalness !== undefined) {
                                    materialItem.metalness = currentGroup.userData['metalness'];
                                }

                                if (this.attributeExists(currentGroup.userData, 'clearcoat')) {
                                    materialItem.clearcoat = currentGroup.userData['clearcoat'];
                                }

                                if (this.attributeExists(currentGroup.userData, 'clearcoatRoughness')) {
                                    materialItem.clearcoat = currentGroup.userData['clearcoatRoughness'];
                                }
                            }
    }

    attributeExists(userData: any, property: string): boolean
    {
        if (!Object.hasOwn(userData, property)) {
            return false;
        }

        const value = (userData as unknown as Record<string, unknown>)[property];

        return value !== undefined && value !== null;    
    }

    importScene(scene: THREE.Scene): void {
        this.scene = scene;
        console.log("scene", this.scene);
        
        if (this.scene.userData['selectedCamera']) {
            this.controlsService.setCameras(this.scene.userData['cameras']);
            this.controlsService.setSelectedCamera(this.scene.userData['selectedCamera']);
            this.controlsService.setSelectedCamera(this.scene.userData['selectedCamera']);
        } else {
            this.controlsService.setCameras(this.scene.userData['cameras']);
        }

        this.controlsService.setSceneColor(scene.userData['backgroundColor']);
        // The form needs to be set to the correct background color.
        const groups: THREE.Group[] 
        = this.scene.children.filter( (child: THREE.Object3D) => child.type === 'Group' ) as THREE.Group[];
        
        this.importService.setGroupImport(groups);



        console.log("imported scene",this.scene);

        const threeGroups: ThreeGroup[] = groups.map( (group: THREE.Group) => {return {name: group.userData['name'], group}; })

        if (threeGroups[0].group?.userData['cameraLaX']) {
            this.controlsService.setCameraLaXPosition(threeGroups[0].group?.userData['cameraLaX']);
        }

        if (threeGroups[0].group?.userData['cameraLaY']) {
            this.controlsService.setCameraLaYPosition(threeGroups[0].group?.userData['cameraLaY']);
        }

        if (threeGroups[0].group?.userData['cameraLaZ']) {
            this.controlsService.setCameraLaZPosition(threeGroups[0].group?.userData['cameraLaZ']);
        }

        this.allGroups = threeGroups;
    }

    updateLookup(camera: CameraData): void {
        // Three.js cameras do not persist their lookAt target when serializing a scene.
        // Maintain the target coordinates separately and restore the camera direction after importing.
        const lookAtVector = new THREE.Vector3(camera.cameraLaX, camera.cameraLaY, camera.cameraLaZ);

        this.camera.lookAt(lookAtVector);
    }

}
