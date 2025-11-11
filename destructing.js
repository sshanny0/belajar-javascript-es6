/**
 * Array destructuring
 */

const Fullstack = ["Frontend", "Backend", "Database"];
console.log(Fullstack[0], Fullstack[1], Fullstack[2]);

const [F, B, D] = Fullstack; // destructuring array
console.log(F, B, D);

// Object destructuring
const biodata = { firstName: "Shafira", lastName: "Shalehanny", age: 23 };
const { firstName, lastName } = biodata; 
let { age } = biodata;
console.log({fullName: `${firstName} ${lastName}`, age});