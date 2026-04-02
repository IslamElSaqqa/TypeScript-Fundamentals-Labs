import Point2D from "../Task-2/2D-Point";
class Point3D extends Point2D {
    z: number;

    constructor(x: number, y: number, z: number) {
        super(x, y); // call parent constructor
        this.z = z;
    }

  // Override method
    getDistance(other: Point3D): number {
        const dx = other.x - this.x;
        const dy = other.y - this.y;
        const dz = other.z - this.z;

    return Math.sqrt(dx ** 2 + dy ** 2 + dz ** 2);
    }
}

const p3 = new Point3D(1, 2, 3);
const p4 = new Point3D(4, 6, 8);

console.log(p3.getDistance(p4)); // 3D distance