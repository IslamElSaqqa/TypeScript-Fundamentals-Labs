export default class Point2D {
    x: number;
    y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
}

  // Method to calculate distance to another point
    getDistance(other: Point2D): number {
        const dx = other.x - this.x;
        const dy = other.y - this.y;

    return Math.sqrt(dx * dx + dy * dy);
    }
}


const p1 = new Point2D(2, 3);
const p2 = new Point2D(6, 7);

console.log(p1.getDistance(p2)); // distance