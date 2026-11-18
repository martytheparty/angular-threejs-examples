import * as THREE from 'three';
import { GeometryClass } from '../geometry/geometry-class';
import { MaterialClass } from '../material/material-class';
import { ShapeClass } from '../shape/shape-class';
import { ThreePointClass } from '../threepoint/three-point-class';
import { TwoPointClass } from '../twopoint/two-point-class';

export type MeshType =
    ReturnType<typeof MeshClass.getList>[number];

export class MeshClass {
  GeometryClass = GeometryClass;
  ShapeClass = ShapeClass;
  ThreePointClass = ThreePointClass;
  TwoPointClass = TwoPointClass;

  static getList(): string[] {
        return [
            'cube',
            'capsule',
            'sphere',
            'candlestick',
            'tube',
            'gear',
            'star',
            'square',
            'shrinking helix',
            'triangle',
            '2lathe'
        ] as const;
    }

  getMeshFunction(meshName: string): () => THREE.Mesh {
    if (meshName === 'sphere') {
      return this.getSphereMesh.bind(this);
    }

    if (meshName === 'candlestick') {
      return this.getLatheCandleStickMesh.bind(this);
    }

    if (meshName === 'tube') {
      return this.getTubeMesh.bind(this);
    }

    if (meshName === 'gear') {
      return this.getGearMesh.bind(this);
    }

    if (meshName === 'star') {
      return this.getStarMesh.bind(this);
    }

    if (meshName === 'square') {
      return this.getSquareMesh.bind(this);
    }

    if (meshName === 'shrinking helix') {
      return this.getShrinkingHelixMesh.bind(this);
    }

    if (meshName === 'triangle') {
      return this.getTriangleMesh.bind(this);
    }

    if (meshName === '2lathe') {
      return this.getSimpleTwoLathe.bind(this);
    }

    if (meshName === 'cube') {
      return this.getBoxMesh.bind(this);
    }

    if (meshName === 'capsule') {
      return this.getCapsuleMesh.bind(this);
    }

    return this.getLatheCandleStickMesh;
  }

  getMaterial(): THREE.Material {
    return MaterialClass.getPhongMaterial();
  }

// ✅ MeshBasicMaterial
// ✅ MeshNormalMaterial
// ✅ MeshLambertMaterial
// ✅ MeshPhongMaterial
// ✅ MeshStandardMaterial
// ✅ MeshPhysicalMaterial
// MeshToonMaterial

  // ✅ 
  getBoxMesh(): THREE.Mesh {
    const geometry = GeometryClass.getBoxGeometry();

    return new THREE.Mesh(geometry, this.getMaterial());
  }

    // ✅ 
  getCapsuleMesh(): THREE.Mesh {
    const geometry = GeometryClass.getCapsuleGeometry();

    return new THREE.Mesh(geometry, this.getMaterial());
  }

  // ✅ 
  getSphereMesh(): THREE.Mesh {
    const geometry = GeometryClass.getSphereGeometry();

    return new THREE.Mesh(geometry, this.getMaterial());
  }

   getTubeMesh(): THREE.Mesh {
    const geometry = GeometryClass.getTubeGeometry(32, 1, 64, false);
    geometry.center();
    return new THREE.Mesh(geometry, this.getMaterial());
  }

  getGearMesh(): THREE.Mesh {
    const gear: THREE.Shape = ShapeClass.getShapeFunction('gear')();

    const geometry = new THREE.ExtrudeGeometry(gear, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.1,
    });

    geometry.center();

    return new THREE.Mesh(geometry, this.getMaterial());
  }

  getStarMesh(): THREE.Mesh {
    const star = ShapeClass.getStar();
    const geometry = GeometryClass.getExtrudeGeometry(star, .5, true, .1, .1);

    return new THREE.Mesh(geometry, this.getMaterial());
  }

  getTriangleMesh(): THREE.Mesh {
    const triangle = ShapeClass.getShapeFunction('triangle');
    const geometry = new THREE.ShapeGeometry(triangle());
    geometry.center();
    const mesh = new THREE.Mesh(geometry, this.getMaterial());

    return mesh;
  }

  getSquareMesh(): THREE.Mesh {
    const square = ShapeClass.getShapeFunction('square');
    const geometry = new THREE.ShapeGeometry(square());
    geometry.center();
    const mesh = new THREE.Mesh(geometry, this.getMaterial());

    return mesh;
  }


  getShrinkingHelixMesh(): THREE.Mesh {
    const curve = this.getShrinkingHelixCurve();
    const geometry = new THREE.TubeGeometry(curve, 256, 0.08, 16, false);

    return new THREE.Mesh(geometry, this.getMaterial());
  }

  getShrinkingHelixCurve(): THREE.CatmullRomCurve3 {
    const points: THREE.Vector3[] = ThreePointClass.getPointsFunction('shrinkingHelixPoints')();
    return new THREE.CatmullRomCurve3(points);
  }

  getSimpleTwoLathe(): THREE.Mesh {
    const points: THREE.Vector2[] = TwoPointClass.getPointsFunction('lathePoints')();
    const geometry = new THREE.LatheGeometry(points, 64);
    geometry.center();

    return new THREE.Mesh(geometry, this.getMaterial());
  }

  getLatheCandleStickMesh(): THREE.Mesh {
    const points: THREE.Vector2[] = TwoPointClass.getPointsFunction('candlestick')();
    const geometry = new THREE.LatheGeometry(points, 64);
    geometry.center();

    return new THREE.Mesh(geometry, this.getMaterial());
  }   
}
