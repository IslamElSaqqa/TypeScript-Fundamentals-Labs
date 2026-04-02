enum Direction {
    Up,
    Down,
    Left,
    Right
}
let move: Direction = Direction.Up;
console.log(move); // 0

enum Status {
    Success = 200,
    NotFound = 404,
    ServerError = 500
}

let response: Status = Status.Success;
console.log(response); // 200

// Combined example
enum Role {
    Admin,
    User
}

type ID = number | string;

function getUserInfo(id: ID): string {
  return `User ID is ${id}`;
}

let userRole: Role = Role.Admin;

console.log(getUserInfo(123));
console.log(userRole);