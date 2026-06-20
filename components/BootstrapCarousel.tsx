"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function BootstrapCarousel() {
    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    return (
        <div
            id="carouselSiquirres"
            className="carousel slide"
            data-bs-ride="carousel"
        >
            <div className="carousel-indicators">
                <button
                    type="button"
                    data-bs-target="#carouselSiquirres"
                    data-bs-slide-to="0"
                    className="active"
                />

                <button
                    type="button"
                    data-bs-target="#carouselSiquirres"
                    data-bs-slide-to="1"
                />

                <button
                    type="button"
                    data-bs-target="#carouselSiquirres"
                    data-bs-slide-to="2"
                />

                <button
                    type="button"
                    data-bs-target="#carouselSiquirres"
                    data-bs-slide-to="3"
                />
            </div>

            <div className="carousel-inner">
                <div className="carousel-item active">
                    <Image
                        src="/img/galeria_01.jpg"
                        alt="Pesas"
                        fill
                        className="carousel-image"
                        sizes="(max-width:768px) 100vw, 1200px"
                    />

                    <div className="carousel-caption d-none d-md-block">
                        <h5>Pesas</h5>
                        <p>Disponemos de todo tipo de pesas</p>
                    </div>
                </div>

                <div className="carousel-item">
                    <Image
                        src="/img/galeria_02.jpg"
                        alt="Clases"
                        fill
                        className="carousel-image"
                        sizes="(max-width:768px) 100vw, 1200px"
                    />

                    <div className="carousel-caption d-none d-md-block">
                        <h5>Clases Participativas</h5>
                        <p>
                            Brindamos asesorías para realizar las correcciones
                            en la forma de ejecutar las rutinas
                        </p>
                    </div>
                </div>

                <div className="carousel-item">
                    <Image
                        src="/img/galeria_03.jpg"
                        alt="Cardio"
                        fill
                        className="carousel-image"
                        sizes="(max-width:768px) 100vw, 1200px"
                    />

                    <div className="carousel-caption d-none d-md-block">
                        <h5>Cardio</h5>
                        <p>
                            Contamos con maquinaria especializada
                        </p>
                    </div>
                </div>

                <div className="carousel-item">
                    <Image
                        src="/img/galeria_04.jpg"
                        alt="Todos los niveles"
                        fill
                        className="carousel-image"
                        sizes="(max-width:768px) 100vw, 1200px"
                    />

                    <div className="carousel-caption d-none d-md-block">
                        <h5>Todos los niveles</h5>
                        <p>
                            Ven e inicia en este mundo
                        </p>
                    </div>
                </div>
            </div>

            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselSiquirres"
                data-bs-slide="prev"
            >
                <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                />
            </button>

            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselSiquirres"
                data-bs-slide="next"
            >
                <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                />
            </button>
        </div>
    );
}
