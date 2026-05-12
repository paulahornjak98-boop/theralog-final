import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { IME_APLIKACIJE, RouteNames } from "../constants.js";
import { useNavigate } from "react-router-dom";

export default function Izbornik() {
    const navigate = useNavigate()
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="#home">{IME_APLIKACIJE}</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link onClick={()=>navigate(RouteNames.HOME)}>Pocetna</Nav.Link>
                        <NavDropdown title="Djeca" id="djeca-dropdown">
                            <NavDropdown.Item onClick={()=>navigate(RouteNames.DJECA)}>
                                Djeca
                            </NavDropdown.Item>
                        </NavDropdown>
                        <NavDropdown title="Sesije" id="sesije-dropdown">
                            <NavDropdown.Item onClick={()=>navigate(RouteNames.SESIJE)}>
                                Sesije
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
