import { sesije } from "./SesijePodaci";

async function get(){ return {data: [...sesije]} }
async function getBySifra(sifra){ return {data: sesije.find(s => s.sifra === parseInt(sifra))} }
async function dodaj(sesija){
    sesija.sifra = sesije.length === 0 ? 1 : sesije[sesije.length-1].sifra + 1
    sesije.push(sesija)
}
async function promjeni(sifra, sesija){
    const i = sesije.findIndex(s => s.sifra === parseInt(sifra))
    sesije[i] = {...sesije[i], ...sesija}
}
async function obrisi(sifra){
    sesije.splice(sesije.findIndex(s => s.sifra === parseInt(sifra)), 1)
}
export default{ get, getBySifra, dodaj, promjeni, obrisi }
