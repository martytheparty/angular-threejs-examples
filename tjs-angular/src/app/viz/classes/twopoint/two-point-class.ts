import * as THREE from 'three';

export type TwoPointType =
    ReturnType<typeof TwoPointClass.getList>[number];

export class TwoPointClass {
    static getList(): string[] {
        return [
            'lathePoints',
            'candlestick'
        ] as const;
    }

    static getPointsFunction(pointsName: string): () => THREE.Vector2[] {
        if (pointsName === 'lathePoints') {
            return this.generateLathePointsFunction.bind(this);
        } else if (pointsName === 'candlestick') {
            return this.generateCandlestickPointsFunction.bind(this);
        }

        return this.generateLathePointsFunction.bind(this);
    }

    static generateLathePointsFunction(): THREE.Vector2[] {
        const latheWidth = 1;
        const latheHeight = 1;

        const points: THREE.Vector2[] = [
            new THREE.Vector2(latheWidth + 1, 0),
            new THREE.Vector2(latheWidth, latheHeight),
        ];

        return points;
    }

    static generateCandlestickPointsFunction(): THREE.Vector2[] {
        const points: THREE.Vector2[] = [
        // Base
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(1.2, 0.0),
        new THREE.Vector2(1.1, 0.15),
        new THREE.Vector2(0.9, 0.25),

        // Stem
        new THREE.Vector2(0.35, 0.5),
        new THREE.Vector2(0.3, 2.5),

        // Decorative ring
        new THREE.Vector2(0.55, 2.7),
        new THREE.Vector2(0.35, 2.9),

        // Candle cup
        new THREE.Vector2(0.7, 3.2),
        new THREE.Vector2(0.8, 3.5),
        new THREE.Vector2(0.55, 3.75),
        new THREE.Vector2(0.45, 4.1),

        // Center point to close the top
        new THREE.Vector2(0.3, 3.0),
        new THREE.Vector2(0.0, 3.0),
        ];

        return points;
    
    }

}
