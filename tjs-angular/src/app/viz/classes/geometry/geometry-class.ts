import * as THREE from 'three';
import {
    Brush,
    Evaluator,
    SUBTRACTION,
    INTERSECTION
} from 'three-bvh-csg';

import { CurveClass } from '../curve/curve-class';
import { ShapeClass } from '../shape/shape-class';



export type GeometryType =
    ReturnType<typeof GeometryClass.getList>[number];


// Geometry categories used by this platform:
//
// 1. Self-contained
//    Geometry can be created from its own parameters.
// Self-contained geometries
//   Box
//   Sphere
//   Cylinder
//   Cone
//   Plane
//   Circle
//   Ring
//   Torus
//   TorusKnot
//   Capsule
//   Polyhedra
//
// 2. Dependent
//    Geometry requires another geometric concept,
//    such as a Curve or Shape.
//
// 3. Compound
//    Geometry is constructed from multiple geometric
//    components or operations.

export class GeometryClass {
    static getList(): string[] {
        return [
        'box',
        'sphere',
        'capsule',
        'tube',
        'star',
        'dalek',
        'cylinder'
        // 'torus',
        // 'torusKnot',
        // 'gear',
        // 'square'
        ];
    }

    static getGeometryFunction(geometryName: string): 
    () => 
        THREE.ExtrudeGeometry | 
        THREE.BoxGeometry | 
        THREE.CapsuleGeometry | 
        THREE.SphereGeometry |
        THREE.TubeGeometry |
        THREE.CylinderGeometry |
        THREE.BufferGeometry
    {
        if (geometryName === 'box') {
            return this.getBoxGeometry.bind(this);
        } else if (geometryName === 'star') {
            return this.getStarGeometry.bind(this);
        } else if (geometryName === 'capsule') {
            return this.getCapsuleGeometry.bind(this);
        } else if (geometryName === 'star') {
            return this.getStarGeometry.bind(this);
        } else if (geometryName === 'tube') {
            return this.getTubeGeometry.bind(this);
        } else if (geometryName === 'sphere') {
            return this.getSphereGeometry.bind(this);
        } else if (geometryName === 'dalek') {
            return this.getDalekGeometry.bind(this);
        } else if (geometryName === 'cylinder') {
            return this.getCylinderGeometry.bind(this);
        }

        return this.getBoxGeometry.bind(this);
    }

    static getStarGeometry() {
        const star = ShapeClass.getStar();
        const geometry = GeometryClass.getExtrudeGeometry(star, .5, true, .1, .1);

        return geometry;
    }

    static getExtrudeGeometry(
        shape: THREE.Shape,
        depth: number,
        bevelEnabled: boolean,
        bevelThickness: number,
        bevelSize: number
    ): THREE.ExtrudeGeometry {

        const geometry = new THREE.ExtrudeGeometry(shape, {
            depth,
            bevelEnabled,
            bevelThickness,
            bevelSize,
        });

        geometry.center();

        return geometry;

    }

    static getBoxGeometry(
        width : number = 1, 
        height: number = 1, 
        depth: number = 1,
        widthSegments: number = 32,
        depthSegments: number = 32,
        center: boolean = true,
    ): THREE.BoxGeometry {
        const geometry = new THREE.BoxGeometry(
            width,   
            height,
            depth,
            widthSegments,
            depthSegments
        );

        if (center) {
            geometry.center();
        }

        return geometry;
    }

    static getCapsuleGeometry(
        radius : number = 1, 
        height: number = 1, 
        capSegments: number = 4,
        radialSegments: number = 8,
        heightSegments: number = 32,
        center: boolean = true,
    ): THREE.CapsuleGeometry {
        const geometry = new THREE.CapsuleGeometry(
            radius,   
            height,
            capSegments,
            heightSegments
        );

        if (center) {
            geometry.center();
        }

        return geometry;
    }

    static getCylinderGeometry(
    radiusTop: number = 1,
    radiusBottom: number = 1,
    height: number = 1,
    radialSegments: number = 32,
    heightSegments: number = 1,
    openEnded: boolean = false,
    center: boolean = true
    ): THREE.CylinderGeometry {

        const geometry = new THREE.CylinderGeometry(
            radiusTop,
            radiusBottom,
            height,
            radialSegments,
            heightSegments,
            openEnded
        );

        if (center) {
            geometry.center();
        }

        return geometry;
    }

    static getDalekGeometry(): THREE.BufferGeometry {
        // Create a sphere geometry - which is basically the outer shell
        const headGeometry = this.getSphereGeometry(
                                    50,
                                    128,
                                    64
                                );
        // Create a box that will define what part of the head we keep... everything else is discarded.
        const keepAreaGeometry = this.getBoxGeometry(
                                    100,
                                    50,
                                    100
                                );

        // Create the cylinder geometry for the bottom recess.
        const bottomRecessGeometry = this.getCylinderGeometry(
            42.8, // 47 mm wide at top
            47, // 47 mm wide at bottom
            20  // 20 mm top
        );

        // Create a cylinder for the top opening.
        const topOpeningGeometry = this.getCylinderGeometry(
            19.15,
            19.15,
            60,
            96
        );

        // Create the geometry for the eyestock hole.
        const eyeStockHoleGeometry = this.getCylinderGeometry(
            2,
            2,
            20
        );


        // Brush as a solid object that you can use in a Boolean geometry operation.

        // Prepare the sphere geometry for CSG operations.
        const headBrush = new Brush(headGeometry);
        headBrush.updateMatrixWorld();

        
        // Create a CSG brush to intersect with the sphere, keeping its upper half.
        // Create the clipping volume used to intersect the sphere.
        const keepAreaBrush = new Brush(keepAreaGeometry);
        keepAreaBrush.position.y = 25;
        keepAreaBrush.updateMatrixWorld();     


        // Create a CSG brush for the bottom recess cutter.
        const bottomRecessBrush = new Brush(bottomRecessGeometry);
        bottomRecessBrush.position.y = 10;
        bottomRecessBrush.updateMatrixWorld();  

        // Create a CSG brush for the top opening.
        const topOpeningBrush = new Brush(topOpeningGeometry);
        topOpeningBrush.position.y = 25;
        topOpeningBrush.updateMatrixWorld();

        // Create a CSG brush for the side hole.
        const eyeStockHoleBrush = new Brush(eyeStockHoleGeometry);
        eyeStockHoleBrush.rotation.x = Math.PI / 2;
        eyeStockHoleBrush.position.set(0, 7, 50);
        eyeStockHoleBrush.updateMatrixWorld();

        const evaluator = new Evaluator();

        const  hemisphereResult = evaluator.evaluate(
            headBrush,
            keepAreaBrush,
            INTERSECTION
        );

        const headWithRecessResult = evaluator.evaluate(
            hemisphereResult,
            bottomRecessBrush,
            SUBTRACTION
        );

        const headWithRecessAndTopHoleResult = evaluator.evaluate(
            headWithRecessResult,
            topOpeningBrush,
            SUBTRACTION
        );

        const headWithRecessAndTopAndEyestockHoleResult = evaluator.evaluate(
            headWithRecessAndTopHoleResult,
            eyeStockHoleBrush,
            SUBTRACTION
        );

        const head = headWithRecessAndTopAndEyestockHoleResult.geometry;

        return head;
    }

    static getSphereGeometry(
        radius: number = 1,
        segmentWidth: number = 32,
        segmentHeight: number = 32,
        center: boolean = true,
        phiStart: number = 0,
        phiLength: number = 2*Math.PI,
        thetaStart: number = 0,
        thetaLength: number = Math.PI

    ): THREE.SphereGeometry 
    {
        const geometry = new THREE.SphereGeometry(
            radius,   // radius
            segmentWidth,  // width segments
            segmentHeight,  // height segments
            phiStart, // Horizontal starting angle
            phiLength, // Horizontal sweep
            thetaStart, // Vertical starting angle
            thetaLength, // Vertical sweep
        );

        if (center) {
            geometry.center();
        }

        return geometry;
    };

    static getTubeGeometry(
        tubularSegments: number = 32, 
        radius: number = 1, 
        radialSegments: number = 64, 
        closed: boolean = false): THREE.TubeGeometry
    {

        const curve = CurveClass.getCurveFunction("catmullromcurve3");

        const geometry = new THREE.TubeGeometry(
        curve(),
        tubularSegments,
        radius,
        radialSegments,
        closed,
        );

        return geometry;

    }

    static scaleToFit(object: THREE.Object3D, size = 3): void {
        const box = new THREE.Box3().setFromObject(object);
        const dimensions = new THREE.Vector3();

        box.getSize(dimensions);

        const largestDimension = Math.max(
            dimensions.x,
            dimensions.y,
            dimensions.z
        );

        if (largestDimension === 0) {
            return;
        }

        const scale = size / largestDimension;

        object.scale.multiplyScalar(scale);
    }

    static center(object: THREE.Object3D): void {
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());

        object.position.sub(center);
    }
}
