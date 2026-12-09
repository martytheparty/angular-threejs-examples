import * as THREE from 'three';
import { ClockService } from '../services/clock-service';
import { GroupData } from '../interfaces';

export class VizAnimation {

    private rotationXSpeed = 0;
    private rotationYSpeed = 0;
    private rotationZSpeed = 0;

    private positionX = 0;
    private positionY = 0;
    private positionZ = 0;


    constructor(
        private readonly group: THREE.Object3D,
        private readonly clockService: ClockService
    ) {}

    animate(time: number) {
        const currentTime = this.clockService.getElapsedMilliseconds()/1000;
        const currentPeriod = this.clockService.getPeriod();

        // I rotate the mesh based the rotate value



        if (this.group.children[0]){
            const mesh: THREE.Object3D = this.group.children[0];

            if (mesh.type === "Mesh") {
                mesh.rotation.x = this.degreesToRadians(this.group.userData['rotateX']);
                mesh.rotation.y = this.degreesToRadians(this.group.userData['rotateY']);
                mesh.rotation.z = this.degreesToRadians(this.group.userData['rotateZ']);

                const meshItem = mesh as THREE.Mesh;
                const material = meshItem.material as THREE.Material;

                if ('wireframe' in material) {
                    material.wireframe = this.group.userData['wireframe'];
                }

            }


        }

        // I animate the group rotation
        this.group.rotation.x = this.getRotationRadians(currentTime, currentPeriod, this.rotationXSpeed);
        this.group.rotation.y = this.getRotationRadians(currentTime, currentPeriod, this.rotationYSpeed);
        this.group.rotation.z = this.getRotationRadians(currentTime, currentPeriod, this.rotationZSpeed);



        // first see if the user has assigned a circular orbit to the group

        if(
            this.group.userData['animationOrbitXPosition'] != 0 ||
            this.group.userData['animationOrbitYPosition'] != 0 ||
            this.group.userData['animationOrbitZPosition'] != 0 ||
            this.group.userData['animationOrbitXRadius'] != 0 ||
            this.group.userData['animationOrbitYRadius'] != 0 ||
            this.group.userData['animationOrbitZRadius'] != 0 
        ) {
            const userData: GroupData = this.group.userData as GroupData;
            const position = this.findPositionForOrbit(currentTime, currentPeriod, userData);

            this.group.position.x = position.x;
            this.group.position.y = position.y;
            this.group.position.z = position.z;

        } else { // prioritize orbit over position
            this.group.position.x = this.group.userData['positionX'];
            this.group.position.y = this.group.userData['positionY'];
            this.group.position.z = this.group.userData['positionZ'];
        }


    }

    findPositionForOrbit(
        currentTime: number, // number from 0 to currentPerious
        currentPeriod: number, // total time for reset
        userData: GroupData
    ):  THREE.Vector3 {
        const xRadius = userData.animationOrbitXRadius;
        const yRadius = userData.animationOrbitYRadius;
        const zRadius = userData.animationOrbitZRadius;

        const xPosition = userData.animationOrbitXPosition;
        const yPosition = userData.animationOrbitYPosition;
        const zPosition = userData.animationOrbitZPosition;

        

        const radians = this.getRotationRadians(currentTime, currentPeriod, 1);
        const position = new THREE.Vector3(
            xPosition + xRadius * Math.cos(radians),
            yPosition + yRadius * Math.sin(radians),
            zPosition + zRadius * Math.sin(radians)
        );
        return position;
    }

    setRotationXSpeed(rotationXSpeed: number): void {
        this.rotationXSpeed = rotationXSpeed;
    }

    setRotationYSpeed(rotationYSpeed: number): void {
        this.rotationYSpeed = rotationYSpeed;
    }

    setRotationZSpeed(rotationZSpeed: number): void {
        this.rotationZSpeed = rotationZSpeed;
    }

    getRotationRadians(
        time: number,
        period: number,
        rotationCount: number
    ): number {
        let radians = 0
        if (time > 0 && period > 0) {
           radians =  (time / period) * rotationCount * Math.PI * 2;
        }
        return radians;
    }

    degreesToRadians(degrees: number): number {
        return degrees * Math.PI / 180;
    }
}
