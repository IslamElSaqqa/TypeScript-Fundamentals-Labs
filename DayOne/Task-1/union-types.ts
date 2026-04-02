let id: number | string;

id = 101;      // Ok
id = "A102";   // Ok

// Example in function
function printId(id: number | string) {
    console.log("ID:", id);
}

printId(123);
printId("XYZ");