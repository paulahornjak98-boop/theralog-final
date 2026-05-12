import { useEffect, useState } from "react"
import SesijeService from "../../services/sesije/SesijeService"
import { Button, Table } from "react-bootstrap"
import { FaStar } from "react-icons/fa"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function SesijePregled(){

    const navigate = useNavigate()
    const [sesije, setSesije] = useState([])

    useEffect(()=>{ ucitajSesije() },[])

    async function ucitajSesije() {
        await SesijeService.get().then((odgovor)=>{ setSesije(odgovor.data) })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati sesiju?')) return
        await SesijeService.obrisi(sifra)
        ucitajSesije()
    }

    return(
        <>
        <Link to={RouteNames.SESIJE_NOVA} className="btn btn-success w-100 my-3">
            Dodaj novu sesiju
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Sifra djeteta</th>
                    <th>Datum</th>
                    <th>Komunikacija</th>
                    <th>Vokabular</th>
                    <th>Interakcija</th>
                    <th>Ukupno</th>
                    <th>Napomena</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {sesije && sesije.map((sesija)=>{
                    const ukupno = sesija.komunikacija + sesija.vokabular + sesija.interakcija
                    return (
                    <tr key={sesija.sifra}>
                        <td>{sesija.sifraDjeteta}</td>
                        <td>{sesija.datum}</td>
                        <td style={{textAlign: 'center'}}>{sesija.komunikacija}</td>
                        <td style={{textAlign: 'center'}}>{sesija.vokabular}</td>
                        <td style={{textAlign: 'center'}}>{sesija.interakcija}</td>
                        <td style={{textAlign: 'center'}}>
                            <FaStar
                                size={20}
                                color={ukupno === 15 ? 'gold' : '#ccc'}
                                className={ukupno === 15 ? 'ikona-max' : ''}
                            />
                            {' '}{ukupno}/15
                        </td>
                        <td>{sesija.napomena}</td>
                        <td>
                            <Button onClick={()=>{navigate(`/sesije/${sesija.sifra}`)}}>
                                Promjeni
                            </Button>
                            &nbsp;&nbsp;
                            <Button variant="danger" onClick={()=>{obrisi(sesija.sifra)}}>
                                Obrisi
                            </Button>
                        </td>
                    </tr>
                    )
                })}
            </tbody>
        </Table>
        </>
    )
}
