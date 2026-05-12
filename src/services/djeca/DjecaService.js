import { djeca } from "./DjecaPodaci";

async function get(){ return {data: [...djeca]} }
async function getBySifra(sifra){ return {data: djeca.find(d => d.sifra === sifra)} }
async function dodaj(dijete){
    djeca.push(dijete)
}
async function promjeni(sifra, dijete){
    const i = djeca.findIndex(d => d.sifra === sifra)
    djeca[i] = {...djeca[i], ...dijete}
}
async function obrisi(sifra){
    djeca.splice(djeca.findIndex(d => d.sifra === sifra), 1)
}
export default{ get, getBySifra, dodaj, promjeni, obrisi }
