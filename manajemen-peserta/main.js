import {    rawPeserta } from "./data/peserta.js";
import { displayPeserta, createPesertaMap, getUniqueEmails, getPesertaByClass, getUniquePeserta } from "./utils/pesertaProcessor.js";
import { Validator } from "./utils/validator.js";

// TASK 1: Display Peserta with default params
console.log(displayPeserta("Didi", 80))

// TASK 2: Display peserta dari Map
const pesertaMap = createPesertaMap(rawPeserta)
let hanny = pesertaMap.get("hanny@gmail.com")
console.log(displayPeserta(hanny.name, hanny.score))

// TASK 3: Display total raw vs total unique
console.log(`Total Raw Data: ${rawPeserta.length}`);
console.log(`Total Unique Email: ${getUniqueEmails(rawPeserta).length}`);

// TASK 4: Get peserta berdasarkan nama kelasnya
console.log("Get peserta berdasarkan kelasnya")
const jsFund = getPesertaByClass(getUniquePeserta(rawPeserta), "Fullstack Developer")
console.log(jsFund);

// TASK 5: Text validator
const validator = new Validator(85, 100);
let testValidScore = pesertaMap.get("hanny@gmail.com")
console.log(validator.getValidationDetail(testValidScore.score))