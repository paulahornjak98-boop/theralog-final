import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import SesijeService from "../../services/sesije/SesijeService"
import DjecaService from "../../services/djeca/DjecaService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function SesijaPromjena(){
    const navigate = useNavigate()
    const params = useParams()
    const [sesija, setSesija] = useState({})
    const [djeca, setDjeca] = useState([])

    useEffect(()=>{
        SesijeService.getBySifra(params.sifra).then((odgovor)=>{ setSesija(odgovor.data) })
        DjecaService.get().then((odgovor)=>{ setDjeca(odgovor.data) })
    },[])

    async function promjeni(sesija) {
        await SesijeService.promjeni(params.sifra, sesija).then(()=>{ navigate(RouteNames.SESIJE) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        promjeni({
            sifraDjeteta: p.get('sifraDjeteta'),
            datum: p.get('datum'),
            komunikacija: parseInt(p.get('komunikacija')),
            vokabular: parseInt(p.get('vokabular')),
            interakcija: parseInt(p.get('interakcija')),
            napomena: p.get('napomena')
        })
    }

    return(
        <>
            <h3>Promjena sesije</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="sifraDjeteta">
                    <Form.Label>Dijete</Form.Label>
                    <Form.Select name="sifraDjeteta" value={sesija.sifraDjeteta || ''} onChange={(e)=>setSesija({...sesija, sifraDjeteta: e.target.value})}>
                        {djeca.map((dijete)=>(
                            <option key={dijete.sifra} value={dijete.sifra}>
                                {dijete.sifra} — {dijete.ime}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="datum">
                    <Form.Label>Datum</Form.Label>
                    <Form.Control type="date" name="datum" defaultValue={sesija.datum}/>
                </Form.Group>
                <Form.Group controlId="komunikacija">
                    <Form.Label>Komunikacija (1-5)</Form.Label>
                    <Form.Select name="komunikacija" value={sesija.komunikacija || ''} onChange={(e)=>setSesija({...sesija, komunikacija: parseInt(e.target.value)})}>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="vokabular">
                    <Form.Label>Vokabular (1-5)</Form.Label>
                    <Form.Select name="vokabular" value={sesija.vokabular || ''} onChange={(e)=>setSesija({...sesija, vokabular: parseInt(e.target.value)})}>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="interakcija">
                    <Form.Label>Interakcija (1-5)</Form.Label>
                    <Form.Select name="interakcija" value={sesija.interakcija || ''} onChange={(e)=>setSesija({...sesija, interakcija: parseInt(e.target.value)})}>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="napomena">
                    <Form.Label>Napomena</Form.Label>
                    <Form.Control type="text" name="napomena" defaultValue={sesija.napomena}/>
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.SESIJE} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Promjeni sesiju</Button></Col>
                </Row>
            </Form>
        </>
    )
}
