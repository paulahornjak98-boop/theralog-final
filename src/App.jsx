import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import DjecaPregled from './pages/djeca/DjecaPregled'
import DijeteNovo from './pages/djeca/DijeteNovo'
import DijetePromjena from './pages/djeca/DijetePromjena'
import SesijePregled from './pages/sesije/SesijePregled'
import SesijaNova from './pages/sesije/SesijaNova'
import SesijaPromjena from './pages/sesije/SesijaPromjena'
import Home from './pages/Home'

function App() {
  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.DJECA} element={<DjecaPregled />} />
        <Route path={RouteNames.DJECA_NOVO} element={<DijeteNovo />} />
        <Route path={RouteNames.DJECA_PROMJENA} element={<DijetePromjena />} />
        <Route path={RouteNames.SESIJE} element={<SesijePregled />} />
        <Route path={RouteNames.SESIJE_NOVA} element={<SesijaNova />} />
        <Route path={RouteNames.SESIJE_PROMJENA} element={<SesijaPromjena />} />
      </Routes>
      <hr />
      TheraLog | Paula Hornjak
    </Container>
  )
}

export default App
