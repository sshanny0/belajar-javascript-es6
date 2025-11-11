/**
 * variable
 * var
 * let
 * const
 */

const phi = 3.14; // const tidak dapat di redeclare dan di reassign

const peserta = [
    "Hanny",
    "Budi",
    "Ani"
]
console.log(peserta);
peserta[0] = "Susi"; // isi array dapat diubah walaupun menggunakan const
peserta.push("Tono");
console.log(peserta);

const pesertaObj = {
    firstName: "Shafira",
    age: 23
}
// before
console.log(pesertaObj);
pesertaObj.age = 24; // properti pada object dapat diubah walaupun menggunakan const
pesertaObj.lastName = "Shalehanny"; // menambah properti baru pada object
// after
console.log(pesertaObj);

var x = 10;
var x = 20; // var dapat redeclare
{
    let x = 2; // let sbg object scope, sehingga hanya bekerja didalam blok ini saja
    x = 3; // let dapat di reassign

    let p = phi;
    console.log({
        x: x, p: phi
    }); 
}

console.log({
    x:x,
    p: phi
}); // 10
