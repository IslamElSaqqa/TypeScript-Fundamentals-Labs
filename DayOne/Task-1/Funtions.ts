function add(a: number, b: number): number {
    return a + b;
}

let result = add(5, 10);
console.log(result); // 15

// Optional parameter example
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    } else {
        return `Hello, ${name}!`;
    }
}

console.log(greet("Alice"));

// Default parameter example
function greetWithDefault(name: string, greeting: string = "Hi"): string {
    return `${greeting}, ${name}!`;
}

console.log(greetWithDefault("Bob"));