import { useEffect, useState } from "react"
import DjecaService from "../../services/djeca/DjecaService"
import { Button, Table } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function DjecaPregled(){

    const navigate = useNavigate()
    const [djeca, setDjeca] = useState([])

    useEffect(()=>{ ucitajDjecu() },[])

    async function ucitajDjecu() {
        await DjecaService.get().then((odgovor)=>{ setDjeca(odgovor.data) })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati dijete?')) return
        await DjecaService.obrisi(sifra)
        ucitajDjecu()
    }

    return(
        <>
        <Link to={RouteNames.DJECA_NOVO} className="btn btn-success w-100 my-3">
            Dodaj novo dijete
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Sifra</th>
                    <th>Ime</th>
                    <th>Godiste</th>
                    <th>Dijagnoza</th>
                    <th>Terapeut</th>
                    <th>Datum ukljucenja</th>
                    <th>Datum zavrsetka</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {djeca && djeca.map((dijete)=>(
                    <tr key={dijete.sifra}>
                        <td>{dijete.sifra}</td>
                        <td>{dijete.ime}</td>
                        <td>{dijete.godiste}</td>
                        <td>{dijete.dijagnoza}</td>
                        <td>{dijete.terapeut}</td>
                        <td>{dijete.datumUkljucenja}</td>
                        <td style={{color: dijete.datumZavrsetka ? 'red' : 'green', fontWeight: 'bold'}}>
                            {dijete.datumZavrsetka ? dijete.datumZavrsetka : 'U terapiji'}
                        </td>
                        <td>
                            <Button onClick={()=>{navigate(`/djeca/${dijete.sifra}`)}}>
                                Promjeni
                            </Button>
                            &nbsp;&nbsp;
                            <Button variant="danger" onClick={()=>{obrisi(dijete.sifra)}}>
                                Obrisi
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
