import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import DjecaService from "../../services/djeca/DjecaService"

export default function DijeteNovo(){
    const navigate = useNavigate()

    async function dodaj(dijete){
        await DjecaService.dodaj(dijete).then(()=>{ navigate(RouteNames.DJECA) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        dodaj({
            sifra: p.get('sifra'),
            ime: p.get('ime'),
            godiste: parseInt(p.get('godiste')),
            dijagnoza: p.get('dijagnoza'),
            terapeut: p.get('terapeut'),
            datumUkljucenja: p.get('datumUkljucenja'),
            datumZavrsetka: p.get('datumZavrsetka') || null
        })
    }

    return (
        <>
            <h3>Unos novog djeteta</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="sifra">
                    <Form.Label>Evidencijska sifra</Form.Label>
                    <Form.Control type="text" name="sifra" placeholder="TL-2025-011" required />
                </Form.Group>
                <Form.Group controlId="ime">
                    <Form.Label>Ime</Form.Label>
                    <Form.Control type="text" name="ime" required />
                </Form.Group>
                <Form.Group controlId="godiste">
                    <Form.Label>Godiste</Form.Label>
                    <Form.Control type="number" name="godiste" min="2000" max="2024" />
                </Form.Group>
                <Form.Group controlId="dijagnoza">
                    <Form.Label>Dijagnoza</Form.Label>
                    <Form.Select name="dijagnoza">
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
                    <Form.Select name="terapeut">
                        <option>Paula Hornjak</option>
                        <option>Ana Kovac</option>
                        <option>Marko Blazevic</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="datumUkljucenja">
                    <Form.Label>Datum ukljucenja</Form.Label>
                    <Form.Control type="date" name="datumUkljucenja" />
                </Form.Group>
                <Form.Group controlId="datumZavrsetka">
                    <Form.Label>Datum zavrsetka (ostavite prazno ako je u terapiji)</Form.Label>
                    <Form.Control type="date" name="datumZavrsetka" />
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.DJECA} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Dodaj dijete</Button></Col>
                </Row>
            </Form>
        </>
    )
}
