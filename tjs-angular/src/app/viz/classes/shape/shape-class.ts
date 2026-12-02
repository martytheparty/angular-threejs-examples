import * as THREE from 'three';

export type ShapeType =
    ReturnType<typeof ShapeClass.getList>[number];

export class ShapeClass {
    static getList(): string[] {
        return [
            'gear',
            'star',
            'triangle',
            'square'
        ] as const;
    }

    static getShapeFunction(shapeName: ShapeType): () => THREE.Shape {
        if (shapeName === 'gear') {
            return this.getGearShape.bind(this);
        } else if (shapeName === 'star') {
            return this.getStar.bind(this);
        } else if (shapeName === 'triangle') {
            return this.getTriangle.bind(this);
        } else if (shapeName === 'square') {
            return this.getSquare.bind(this);
        }

        return this.getGearShape.bind(this);
    }

    static getGearShape(
        teeth: number  = 10, 
        outerRadius: number = 1.8, 
        rootRadius: number = 1.1, 
        segmentsPerTooth: number  = 6
    ): THREE.Shape {
        const gear = new THREE.Shape();
        
        for (let i = 0; i < teeth * segmentsPerTooth; i++) {
            const segment = i % segmentsPerTooth;
    
            let radius: number;
    
            switch (segment) {
            case 0: // valley before tooth
                radius = rootRadius;
                break;
    
            case 1: // outside edge
                radius = outerRadius;
                break;
    
            case 2: // flat top of tooth
                radius = outerRadius;
                break;
    
            case 3: // falling edge
                radius = rootRadius;
                break;
    
            default:
                radius = rootRadius;
            }
    
            const angle = (i / (teeth * segmentsPerTooth)) * Math.PI * 2 - Math.PI / 2;
    
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
    
            if (i === 0) {
                gear.moveTo(x, y);
            } else {
                gear.lineTo(x, y);
            }
        }
    
        gear.closePath();

        return gear;
    }

    static getStar(): THREE.Shape {
        const star = new THREE.Shape();
        const outerRadius = 1.8;
        const innerRadius = 1;
        const points = 5;
    
        for (let i = 0; i < points * 2; i++) {
            const angle = (i * Math.PI) / points - Math.PI / 2;
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
    
            if (i === 0) {
            star.moveTo(x, y);
            } else {
            star.lineTo(x, y);
            }
        }
    
        star.closePath();
        return star;
    }

    static getTriangle(): THREE.Shape {
        const triangle = new THREE.Shape();
        triangle.moveTo(0, 0);
        triangle.lineTo(2, 0);
        triangle.lineTo(1, 2);
        triangle.closePath();
        return triangle;
    }

    static getSquare(): THREE.Shape {
        const square = new THREE.Shape();
        square.moveTo(0, 0);
        square.lineTo(2, 0);
        square.lineTo(2, 2);
        square.lineTo(0, 2);
        square.closePath();
        return square;
    }

}
