import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import DjecaService from "../../services/djeca/DjecaService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function DijetePromjena(){
    const navigate = useNavigate()
    const params = useParams()
    const [dijete, setDijete] = useState({})

    useEffect(()=>{ ucitajDijete() },[])

    async function ucitajDijete() {
        await DjecaService.getBySifra(params.sifra).then((odgovor)=>{ setDijete(odgovor.data) })
    }

    async function promjeni(dijete) {
        await DjecaService.promjeni(params.sifra, dijete).then(()=>{ navigate(RouteNames.DJECA) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        promjeni({
            ime: p.get('ime'),
            godiste: parseInt(p.get('godiste')),
            dijagnoza: p.get('dijagnoza'),
            terapeut: p.get('terapeut'),
            datumUkljucenja: p.get('datumUkljucenja'),
            datumZavrsetka: p.get('datumZavrsetka') || null
        })
    }

    return(
        <>
            <h3>Promjena podataka djeteta</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="sifra">
                    <Form.Label>Evidencijska sifra</Form.Label>
                    <Form.Control type="text" disabled value={dijete.sifra || ''}/>
                </Form.Group>
                <Form.Group controlId="ime">
                    <Form.Label>Ime</Form.Label>
                    <Form.Control type="text" name="ime" required defaultValue={dijete.ime}/>
                </Form.Group>
                <Form.Group controlId="godiste">
                    <Form.Label>Godiste</Form.Label>
                    <Form.Control type="number" name="godiste" min="2000" max="2024" defaultValue={dijete.godiste}/>
                </Form.Group>
                <Form.Group controlId="dijagnoza">
                    <Form.Label>Dijagnoza</Form.Label>
                    <Form.Select name="dijagnoza" value={dijete.dijagnoza || ''} onChange={(e)=>setDijete({...dijete, dijagnoza: e.target.value})}>
                        <option>Dislalija</option>
                        <option>Mucanje</option>
                        <option>Poremecaj iz spektra autizma</option>
                        <option>Razvojni jezicni poremecaj</option>
                        <option>Dizartrija</option>
                        <option>Selektivni mutizam</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="terapeut">
                    <Form.Label>Terapeut</Form.Label>
                    <Form.Select name="terapeut" value={dijete.terapeut || ''} onChange={(e)=>setDijete({...dijete, terapeut: e.target.value})}>
                        <option>Paula Hornjak</option>
                        <option>Ana Kovac</option>
                        <option>Marko Blazevic</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="datumUkljucenja">
                    <Form.Label>Datum ukljucenja</Form.Label>
                    <Form.Control type="date" name="datumUkljucenja" defaultValue={dijete.datumUkljucenja}/>
                </Form.Group>
                <Form.Group controlId="datumZavrsetka">
                    <Form.Label>Datum zavrsetka (ostavite prazno ako je u terapiji)</Form.Label>
                    <Form.Control type="date" name="datumZavrsetka" defaultValue={dijete.datumZavrsetka || ''}/>
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.DJECA} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Promjeni podatke</Button></Col>
                </Row>
            </Form>
        </>
    )
}
