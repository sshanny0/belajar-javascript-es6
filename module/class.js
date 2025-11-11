class Kalkulator {
    // default kelas yang dipanggil pada kelas
    hitung(operasi, a, b){
        switch (operasi) {
            case 'tambah':
                return a+b; 
            case 'kurang':
                return a-b;
            case 'kali':
                return a*b;
            case 'bagi':
                return a/b;
            default:
                console.log(`Operasi ${operasi} tidak ditemukan`)
                break;
        }
    }

    // additional function
    modulo(a, b){
        return a % b;
    }
}

// const a = 10;
// const b = 2;
// const kalkulator = new Kalkulator() //tambah
// console.log(kalkulator.hitung('tambah', a, b));
// console.log(kalkulator.hitung('modulo', a, b));
// console.log(kalkulator.modulo(a,b));

module.exports = {Kalkulator};