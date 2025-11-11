const numbers = [99, 88, 77, 101, 66];
console.log(...numbers); // spread operator

let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);
console.log({ maximum, minimum });

const name = {
    firstName: "Shafira",
    lastName: "Shalehanny"
}

const contact = {
    email: "zzz@mail.com",
    phone: 628123456789
}

let identity = {...name, ...contact}; // menggabungkan 2 object
let withStatus = {...name, active: true}; // menambah properti baru pada object
let override = {...name, firstName: "Hanny"}; // mengganti properti pada object

console.log({ identity, withStatus, override });