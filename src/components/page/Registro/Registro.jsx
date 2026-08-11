export function Registro() {
  return (
    <div className="card shadow-sm p-4 mt-3">
      <h2 className="mb-4">Registro</h2>
      <form>
        <div className="mb-3">
          <label className="form-label">Nombres</label>
          <input className="form-control" type="text" placeholder="Tus nombres" />
        </div>

        <div className="mb-3">
          <label className="form-label">Apellidos</label>
          <input className="form-control" type="text" placeholder="Tus apellidos" />
        </div>

        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input className="form-control" type="email" placeholder="tu@correo.com" />
        </div>

        <div className="mb-3">
          <label className="form-label">Edad</label>
          <input className="form-control" type="number" placeholder="Tu edad" />
        </div>

        <div className="mb-3">
          <label className="form-label">Número de contacto</label>
          <input className="form-control" type="tel" placeholder="Tu número" />
        </div>

        <button className="btn btn-primary" type="submit">
          Registrarse
        </button>
      </form>
    </div>
  )
}