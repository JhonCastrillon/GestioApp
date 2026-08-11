import { NavLink, Route, Routes } from 'react-router-dom'
import { Registro } from '../components/page/Registro/Registro'
import { Home } from '../components/page/Home/Home'

export function Router() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary px-3">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Gestión</span>
          <div className="d-flex gap-2">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link" to="/registro">
              Registro
            </NavLink>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registro" element={<Registro />} />
        </Routes>
      </div>
    </>
  )
}