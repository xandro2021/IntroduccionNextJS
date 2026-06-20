import Link from "next/link";
import BootstrapCarousel from "@/components/BootstrapCarousel";

export default function HomePage() {
    return (
        <>
            <section className="hero text-center pd-y-extra banner banner_img1">
                <div className="container">
                    <h1 className="display-4 fw-bold banner_titulo">
                        SuperGYM
                        <br />
                        <span className="text-primary">
                            Siquirres
                        </span>
                    </h1>

                    <p className="hero_texto banner_parrafo mt-4">
                        Ofreciendo servicios de entrenamiento
                        a servicio del pueblo Siquirreño para
                        promover el ejercicio y el cuidado de la salud.
                    </p>

                    <p className="fw-bold banner_parrafo">
                        Desde 2013 formando la importancia de cuidar
                        la salud mediante el ejercicio en Siquirres,
                        Limón.
                    </p>

                    <div className="mt-4">
                        <Link
                            href="/clientes"
                            className="btn btn-primary btn-lg me-3"
                        >
                            Lista de miembros
                        </Link>

                        <Link
                            href="/horarios"
                            className="btn btn-outline-primary btn-lg"
                        >
                            Horarios disponibles
                        </Link>
                    </div>
                </div>
            </section>

            <section className="seccion pd-y-extra pd-b-extra">
                <h2 className="text-center mb-5">
                    Nuestras Instalaciones
                </h2>

                <div className="container-xl">
                    <BootstrapCarousel />
                </div>
            </section>
        </>
    );
}
