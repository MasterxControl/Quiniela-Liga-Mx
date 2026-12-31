export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A021 — SILBATAZO INICIAL 🏟️🪙
    El estadio aparece en la oscuridad.
    Se escucha el ambiente del partido.
    Un silbatazo rompe el silencio.
    Una moneda entra girando desde el aire, cae,
    rebota y al detenerse revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a021-contenedor">

            <div class="a021-cielo"></div>

            <div class="a021-estadio">

                <div class="a021-gradas"></div>

                <div class="a021-luces">
                    <i></i><i></i><i></i><i></i>
                </div>

                <div class="a021-cancha">
                    <div class="a021-linea-central"></div>
                    <div class="a021-circulo-central"></div>
                </div>

            </div>

            <div class="a021-publico"></div>

            <div class="a021-silbato">
                <div class="a021-silbato-cuerpo"></div>
                <div class="a021-silbato-boquilla"></div>
            </div>

            <div class="a021-sonido"></div>

            <div class="a021-moneda">
                <div class="a021-moneda-cara">
                    <span>MX</span>
                </div>
                <div class="a021-moneda-borde"></div>
            </div>

            <div class="a021-sombra-moneda"></div>

            <div class="a021-presentacion">
                <div class="a021-titulo">JORNADA</div>
                <div class="a021-numero">${numeroJornada}</div>
                <div class="a021-subtitulo">Liga MX</div>
            </div>

            <div class="a021-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a021-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            font-family: Arial, sans-serif;

            background:
                linear-gradient(
                    to bottom,
                    #03070d 0%,
                    #091421 48%,
                    #10100c 100%
                );

            perspective: 1000px;
        }

        .a021-cielo {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 42%,
                    rgba(119,165,210,.17),
                    transparent 52%
                );

            opacity: 0;
        }

        .a021-estadio {
            position: absolute;

            left: 50%;
            bottom: -8%;

            width: 980px;
            height: 530px;

            transform:
                translateX(-50%)
                scale(.72);

            z-index: 8;

            opacity: 0;
        }

        .a021-gradas {
            position: absolute;

            left: 50%;
            top: 0;

            width: 920px;
            height: 310px;

            transform:
                translateX(-50%);

            border-radius:
                48% 48% 12% 12%;

            background:
                repeating-linear-gradient(
                    to bottom,
                    #343638 0px,
                    #343638 12px,
                    #252729 13px,
                    #252729 22px
                );

            border:
                12px solid #17191b;

            box-shadow:
                inset 0 -35px 45px rgba(0,0,0,.65),
                0 -8px 20px rgba(0,0,0,.65);
        }

        .a021-gradas::after {
            content: "";

            position: absolute;

            left: 50%;
            bottom: -90px;

            width: 870px;
            height: 210px;

            transform:
                translateX(-50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    #1c5c32 0%,
                    #123c23 55%,
                    #06140b 100%
                );

            border:
                8px solid #152419;
        }

        .a021-luces {
            position: absolute;

            left: 50%;
            top: 35px;

            width: 900px;

            transform:
                translateX(-50%);

            display: flex;
            justify-content: space-between;

            padding: 0 50px;

            box-sizing: border-box;

            z-index: 5;
        }

        .a021-luces i {
            display: block;

            width: 90px;
            height: 12px;

            border-radius: 20px;

            background: #fff4cb;

            box-shadow:
                0 0 12px #fff1bd,
                0 0 30px rgba(255,226,145,.8);

            opacity: .7;
        }

        .a021-cancha {
            position: absolute;

            left: 50%;
            bottom: 25px;

            width: 720px;
            height: 230px;

            transform:
                translateX(-50%)
                perspective(500px)
                rotateX(53deg);

            border:
                5px solid rgba(218,242,220,.65);

            background:
                repeating-linear-gradient(
                    90deg,
                    rgba(32,112,57,.9) 0 80px,
                    rgba(38,129,66,.9) 80px 160px
                );

            box-shadow:
                0 -5px 35px rgba(42,142,72,.2);
        }

        .a021-linea-central {
            position: absolute;

            left: 50%;
            top: 0;

            width: 4px;
            height: 100%;

            transform:
                translateX(-50%);

            background:
                rgba(255,255,255,.65);
        }

        .a021-circulo-central {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 120px;
            height: 120px;

            transform:
                translate(-50%, -50%);

            border:
                4px solid rgba(255,255,255,.6);

            border-radius: 50%;
        }

        .a021-publico {
            position: absolute;

            left: 50%;
            bottom: 37%;

            width: 850px;
            height: 105px;

            transform:
                translateX(-50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(214,220,218,.35),
                    rgba(85,88,87,.18) 42%,
                    transparent 72%
                );

            filter: blur(4px);

            opacity: 0;

            z-index: 12;
        }

        .a021-silbato {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 115px;
            height: 75px;

            transform:
                translate(-50%, -50%)
                translate(-330px, -90px)
                rotate(-18deg)
                scale(.3);

            opacity: 0;

            z-index: 24;
        }

        .a021-silbato-cuerpo {
            position: absolute;

            left: 0;
            top: 17px;

            width: 85px;
            height: 43px;

            border-radius:
                22px 10px 10px 22px;

            background:
                linear-gradient(
                    145deg,
                    #e8e8e8,
                    #888 45%,
                    #3e3e3e
                );

            border:
                3px solid #2a2a2a;

            box-shadow:
                0 6px 12px rgba(0,0,0,.6);
        }

        .a021-silbato-boquilla {
            position: absolute;

            right: 0;
            top: 3px;

            width: 52px;
            height: 42px;

            border-radius:
                0 25px 25px 0;

            background:
                linear-gradient(
                    to bottom,
                    #bcbcbc,
                    #555
                );

            border:
                3px solid #2b2b2b;
        }

        .a021-sonido {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 15px;
            height: 15px;

            transform:
                translate(-50%, -50%)
                scale(.2);

            border:
                4px solid #fff2b6;

            border-radius: 50%;

            opacity: 0;

            z-index: 23;
        }

        .a021-moneda {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 115px;
            height: 115px;

            transform:
                translate(-50%, -50%)
                translate(0, -390px)
                rotateY(0deg)
                rotateX(0deg)
                scale(.6);

            transform-style: preserve-3d;

            opacity: 0;

            z-index: 35;
        }

        .a021-moneda-cara {
            position: absolute;
            inset: 0;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 28%,
                    #fff0a9 0%,
                    #d5a847 38%,
                    #906522 72%,
                    #4f3514 100%
                );

            border:
                6px solid #b47d27;

            box-shadow:
                inset 0 0 0 4px rgba(255,231,157,.4),
                0 10px 20px rgba(0,0,0,.6);

            backface-visibility: hidden;

            display: flex;
            align-items: center;
            justify-content: center;

            color: #674512;

            font-size: 27px;
            font-weight: 900;

            text-shadow:
                1px 2px 2px rgba(255,241,181,.5);
        }

        .a021-moneda-cara span {
            transform:
                translateZ(2px);
        }

        .a021-moneda-borde {
            position: absolute;
            left: 5px;
            top: 5px;

            width: 105px;
            height: 105px;

            border-radius: 50%;

            border:
                7px dotted rgba(106,72,22,.7);
        }

        .a021-sombra-moneda {
            position: absolute;

            left: 50%;
            bottom: 23%;

            width: 90px;
            height: 22px;

            transform:
                translateX(-50%)
                scale(.2);

            border-radius: 50%;

            background: rgba(0,0,0,.75);

            filter: blur(7px);

            opacity: 0;

            z-index: 20;
        }

        .a021-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.45)
                rotateY(-180deg);

            transform-style: preserve-3d;

            opacity: 0;

            z-index: 40;

            color: #f4f4f4;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 25px rgba(224,180,91,.55);
        }

        .a021-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a021-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #dfdfdf;

            text-shadow:
                0 6px 0 #555,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(222,183,102,.45);
        }

        .a021-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a021-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #fff2bc;

            box-shadow:
                0 0 8px #fff2bc,
                0 0 20px #dda94d;

            opacity: 0;

            z-index: 50;
        }
    `;

    contenedor.appendChild(estilo);

    const cielo =
        contenedor.querySelector(".a021-cielo");

    const estadio =
        contenedor.querySelector(".a021-estadio");

    const publico =
        contenedor.querySelector(".a021-publico");

    const silbato =
        contenedor.querySelector(".a021-silbato");

    const sonido =
        contenedor.querySelector(".a021-sonido");

    const moneda =
        contenedor.querySelector(".a021-moneda");

    const sombraMoneda =
        contenedor.querySelector(".a021-sombra-moneda");

    const presentacion =
        contenedor.querySelector(".a021-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a021-destellos");

    /*
    ============================================================
    1. EL ESTADIO APARECE
    ============================================================
    */

    await cielo.animate(
        [
            { opacity: 0 },
            { opacity: .85 }
        ],
        {
            duration: 900,
            fill: "forwards"
        }
    ).finished;

    await Promise.all([
        estadio.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateX(-50%) scale(.55)"
                },
                {
                    opacity: 1,
                    transform:
                        "translateX(-50%) scale(.72)"
                }
            ],
            {
                duration: 1200,
                easing: "cubic-bezier(.2,.85,.2,1)",
                fill: "forwards"
            }
        ).finished,

        publico.animate(
            [
                { opacity: 0 },
                { opacity: .75 }
            ],
            {
                duration: 1100,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. EL SILBATO ENTRA
    ============================================================
    */

    await silbato.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) translate(-330px,-90px) rotate(-18deg) scale(.3)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translate(-35px,-90px) rotate(-18deg) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "cubic-bezier(.16,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. SILBATAZO
    ============================================================
    */

    await sonido.animate(
        [
            {
                opacity: .9,
                transform:
                    "translate(-50%,-50%) scale(.2)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) scale(8)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(14)"
            }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await silbato.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) translate(-35px,-90px) rotate(-18deg) scale(1)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(-25px,-90px) rotate(-18deg) scale(1.06)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(-35px,-90px) rotate(-18deg) scale(1)"
            }
        ],
        {
            duration: 400,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. LA MONEDA SALE AL AIRE
    ============================================================
    */

    await moneda.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) translate(0,-390px) rotateY(0deg) rotateX(0deg) scale(.6)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translate(-65px,-250px) rotateY(540deg) rotateX(18deg) scale(.78)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translate(80px,-105px) rotateY(1260deg) rotateX(-12deg) scale(1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translate(0,20px) rotateY(1800deg) rotateX(0deg) scale(.9)"
            }
        ],
        {
            duration: 1550,
            easing: "cubic-bezier(.18,.7,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LA MONEDA CAE Y REBOTA
    ============================================================
    */

    await moneda.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) translate(0,20px) rotateY(1800deg) scale(.9)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(0,105px) rotateY(1980deg) scale(.84)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(0,50px) rotateY(2070deg) scale(.88)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(0,92px) rotateY(2160deg) scale(.82)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(0,72px) rotateY(2190deg) scale(.85)"
            }
        ],
        {
            duration: 850,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    await sombraMoneda.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateX(-50%) scale(.2)"
            },
            {
                opacity: .65,
                transform:
                    "translateX(-50%) scale(1)"
            }
        ],
        {
            duration: 450,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. LA MONEDA SE DETIENE
    ============================================================
    */

    await moneda.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) translate(0,72px) rotateY(2190deg) scale(.85)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(0,72px) rotateY(2250deg) scale(.87)"
            },
            {
                transform:
                    "translate(-50%,-50%) translate(0,72px) rotateY(2160deg) scale(.86)"
            }
        ],
        {
            duration: 600,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. LA MONEDA SE CONVIERTE EN EL ANUNCIO
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.12) rotateY(-180deg)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(.72) rotateY(-70deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.07) rotateY(8deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotateY(0deg)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. DESTELLOS DE ESTADIO
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 20; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a021-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 18;

            const distancia =
                220 + (i % 5) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .58;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(
                                calc(-50% + ${x * .45}px),
                                calc(-50% + ${y * .45}px)
                             )
                             scale(1.4)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        800 + (i % 4) * 70,
                    delay:
                        i * 22,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(
        resolve => setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    9. SALIDA
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1) rotateY(0deg)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.1) rotateY(8deg)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        moneda.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) translate(0,72px) rotateY(2160deg) scale(.86)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) translate(0,120px) rotateY(2340deg) scale(.3)"
                }
            ],
            {
                duration: 700,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished
    ]);

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
