// tradisional javascript
function greeting(name) {
    return `Hello, ${name}!`;
}
console.log(greeting("Shafira"));

// modern javascript
const greet = (name) => `Hello, ${name}!`;
console.log(greet("Shalehanny"));

const peserta = {
    firstName: "Shafira",
    lastName: "Shalehanny",
}
const getFullName = (peserta) => {
    peserta.fullName = `${peserta.firstName} ${peserta.lastName}`;
    return peserta.fullName;
}

console.log(getFullName(peserta));