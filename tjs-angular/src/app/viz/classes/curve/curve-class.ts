import * as THREE from 'three';

export type CurveType =
    ReturnType<typeof CurveClass.getList>[number];


export class CurveClass {
   
  static getList(): string[] {
        return [
            'catmullromcurve3'
        ] as const;
    }

    static getCurveFunction(curveName: string): () => THREE.Curve<THREE.Vector3> {
        if (curveName === 'catmullromcurve3') {
        return this.getCatmullRomCurve.bind(this);
        }

        return this.getCatmullRomCurve.bind(this);
    }

    static getCatmullRomCurve(): THREE.Curve<THREE.Vector3> {
        const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 3, 0),
        ]);

        return curve;
    }
    

}
