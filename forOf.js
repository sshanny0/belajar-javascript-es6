const peserta = [
    {firstName: "Hanny", lastName: "Fullstack"},
    {firstName: "Budi", lastName: "Fullstack"},
    {firstName: "Ani", lastName: "Fullstack"}
]

const fullName = [];
for (const p of peserta) {
    fullName.push(`${p.firstName} ${p.lastName}`);
}
console.log(fullName);

// tradisional
for (let i = 0; i < peserta.length; i++) {
    fullName.push(`${peserta[i].firstName} ${peserta[i].lastName}`);
}