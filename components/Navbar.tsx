import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="contenedor">
        <div>
          <h1 className="navbar_titulo">
            SuperGYM
            <span className="navbar_titulo_span">
              Siquirres
            </span>
          </h1>
        </div>

        <ul className="navbar_ul">
          <li className="navbar_li">
            <Link className="navbar_a" href="/">
              Inicio
            </Link>
          </li>

          <li className="navbar_li">
            <Link className="navbar_a" href="/clientes">
              Clientes
            </Link>
          </li>

          <li className="navbar_li">
            <Link className="navbar_a" href="/horarios">
              Horarios
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
