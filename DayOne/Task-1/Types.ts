let username: string = "Islam";
let age: number = 23;
let isStudent: boolean = true;

// Tuple type
let person: [string, number] = ["Islam", 30];
//print the name and age of the person
console.log(`Name: ${person[0]}, Age: ${person[1]}`);

// Array type
let scores: number[] = [90, 85, 88];
console.log(`Scores: ${scores.join(", ")}`);

// Object type
let user: { name: string; age: number } = {
    name: "Ali",
    age: 30
};
console.log(`User: ${user.name}, Age: ${user.age}`);


// Optional property Examplse
interface Employee {
    name: string;
    age: number;
    department?: string; // Optional property
}

let employee1: Employee = {
    name: "Sara",
    age: 28 // department is optional
};

let employee2: Employee = {
    name: "John",
    age: 35,
    department: "HR"
};
console.log(`Employee 1: ${employee1.name}, Age: ${employee1.age}, Department: ${employee1.department}`);
console.log(`Employee 2: ${employee2.name}, Age: ${employee2.age}, Department: ${employee2.department}`);