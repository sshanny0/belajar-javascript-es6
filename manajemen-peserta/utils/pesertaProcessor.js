// membuat function def parameter lulus atau tidak lulus
// kalo ada duplikat, diambil terakhir karena for
export const displayPeserta = (name = "unknown", score = 0, status = score >= 80 ? "LULUS" : "BELUM LULUS") => {
    return `Nama: ${name}, Skor: ${score}, Status: ${status}`;
}

// Desctructing untuk ambil data
export const createPesertaMap = (pesertaList = []) => {
    const pesertaMap = new Map();

    for (const {id, name, email, class: className, score} of pesertaList) {
        pesertaMap.set(email, {id, name, email, class: className, score});
    }

    return pesertaMap;
}

// ambil unique email
export const getUniqueEmails = (pesertaList = []) => {
    // use set
    const emailSet = new Set(pesertaList.map(p => p.email)); // Set untuk unique value
    // return spread unique email
    return [...emailSet];
}

// buat fungsi berdasarkan class
export const getPesertaByClass = (pesertaList = [], className) => {
    /**
     * FOR OF
     * BANDINGKAN APAKAH KELAS DATA SAMA DENGAN KELAS YG DICARI
     * IF TRUE: PUSH DATANYA
     */

    const result = [];

    for (const {id, name, email, class:namaKelas, score} of pesertaList){
        if (namaKelas === className) {
            result.push({id, name, email, class: namaKelas, score});
        }
    }
    return result;
}

// buat fungsi untuk ambil peserta unique
// kalo ada duplikat, diambil terakhir karena for
export const getUniquePeserta = (pesertaList = []) => {
    return [...createPesertaMap(pesertaList).values()];
}