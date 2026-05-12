import { useEffect, useState } from "react"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import SesijeService from "../../services/sesije/SesijeService"
import DjecaService from "../../services/djeca/DjecaService"

export default function SesijaNova(){
    const navigate = useNavigate()
    const [djeca, setDjeca] = useState([])

    useEffect(()=>{
        DjecaService.get().then((odgovor)=>{ setDjeca(odgovor.data) })
    },[])

    async function dodaj(sesija){
        await SesijeService.dodaj(sesija).then(()=>{ navigate(RouteNames.SESIJE) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        dodaj({
            sifraDjeteta: p.get('sifraDjeteta'),
            datum: p.get('datum'),
            komunikacija: parseInt(p.get('komunikacija')),
            vokabular: parseInt(p.get('vokabular')),
            interakcija: parseInt(p.get('interakcija')),
            napomena: p.get('napomena')
        })
    }

    return (
        <>
            <h3>Unos nove sesije</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="sifraDjeteta">
                    <Form.Label>Dijete</Form.Label>
                    <Form.Select name="sifraDjeteta">
                        {djeca.map((dijete)=>(
                            <option key={dijete.sifra} value={dijete.sifra}>
                                {dijete.sifra} — {dijete.ime}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="datum">
                    <Form.Label>Datum</Form.Label>
                    <Form.Control type="date" name="datum" />
                </Form.Group>
                <Form.Group controlId="komunikacija">
                    <Form.Label>Komunikacija (1-5)</Form.Label>
                    <Form.Select name="komunikacija">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="vokabular">
                    <Form.Label>Vokabular (1-5)</Form.Label>
                    <Form.Select name="vokabular">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="interakcija">
                    <Form.Label>Interakcija (1-5)</Form.Label>
                    <Form.Select name="interakcija">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="napomena">
                    <Form.Label>Napomena</Form.Label>
                    <Form.Control type="text" name="napomena" />
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.SESIJE} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Dodaj sesiju</Button></Col>
                </Row>
            </Form>
        </>
    )
}
