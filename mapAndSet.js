// Map, bisa mengambil id yang sama
const peserta = new Map ([
    [101, {firstName: "Hanny", lastName: "Fullstack"}],
    [102, {firstName: "Budi", lastName: "Fullstack"}],
    [103, {firstName: "Ani", lastName: "Fullstack"}]
]);

// mengambil id
console.log(peserta.get(101));
// mengecek apakah ada id
console.log(peserta.has(125));
// ukuran dari map
console.log(peserta.size);

// Set, tidak bisa mengambil yang sama

const language = new Set ([
    "JavaScript",
    "Golang",
    "Python",
    "JavaScript", // duplikat, tidak akan dimasukkan
]);
console.log(language.size);

// Loop
const fullName = [];
for (const p of peserta) {
    for (const p2 of p){
        if (p2.firstName){
                fullName.push(`${p2.firstName} ${p2.lastName}`);
            }
    }
}

console.log(...new Set(fullName));