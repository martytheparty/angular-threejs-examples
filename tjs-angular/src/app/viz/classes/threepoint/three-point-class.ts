import * as THREE from 'three';

export type ThreePointType =
    ReturnType<typeof ThreePointClass.getList>[number];

export class ThreePointClass {
    static getList(): string[] {
        return [
            'shrinkingHelixPoints'
        ] as const;
    }

    static getPointsFunction(pointsName: string): () => THREE.Vector3[] {
        if (pointsName === 'shrinkingHelixPoints') {
            return this.generateShrinkingHelixPointsFunction.bind(this);
        }

        return this.generateShrinkingHelixPointsFunction.bind(this);
    }

    static generateShrinkingHelixPointsFunction(): THREE.Vector3[] {
        const points: THREE.Vector3[] = [];
        const turns = 8;
        const stepsPerTurn = 32;
        const startRadius = 2.0;
        const endRadius = 0.2;
        const height = 6;
        const totalSteps = turns * stepsPerTurn;

        for (let i = 0; i <= totalSteps; i++) {
            const t = i / totalSteps;
            const angle = t * turns * Math.PI * 2;

            // Radius shrinks linearly
            const radius = startRadius * (1 - t) + endRadius * t;

            const x = radius * Math.cos(angle);
            const y = height * (t - 0.5);
            const z = radius * Math.sin(angle);

            points.push(new THREE.Vector3(x, y, z));
        }

        return points;
    }
}
