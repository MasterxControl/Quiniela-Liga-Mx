export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A018 — ENGRANES EN CADENA ⚙️
    Un engrane mueve al siguiente, y éste al siguiente.
    La energía mecánica llega al engrane central y desde él
    sale girando la presentación de JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a018-contenedor">

            <div class="a018-luz"></div>

            <div class="a018-maquina">

                <div class="a018-engran a018-e1">
                    <div class="a018-centro"></div>
                </div>

                <div class="a018-engran a018-e2">
                    <div class="a018-centro"></div>
                </div>

                <div class="a018-engran a018-e3">
                    <div class="a018-centro"></div>
                </div>

                <div class="a018-engran a018-e4">
                    <div class="a018-centro"></div>
                </div>

            </div>

            <div class="a018-energia"></div>

            <div class="a018-anuncio">
                <div class="a018-titulo">JORNADA</div>
                <div class="a018-numero">${numeroJornada}</div>
                <div class="a018-subtitulo">Liga MX</div>
            </div>

            <div class="a018-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a018-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            perspective: 1000px;
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at 50% 50%,
                    #302b25 0%,
                    #191716 42%,
                    #080807 78%,
                    #020202 100%
                );
        }

        .a018-luz {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 620px;
            height: 430px;

            transform:
                translate(-50%, -50%)
                scale(.45);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(235,188,96,.20),
                    rgba(180,125,45,.07) 48%,
                    transparent 72%
                );

            filter: blur(18px);
            opacity: 0;
        }

        .a018-maquina {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 570px;
            height: 430px;

            transform:
                translate(-50%, -50%)
                scale(.7);

            z-index: 15;
        }

        .a018-engran {
            position: absolute;

            border-radius: 50%;

            background:
                repeating-conic-gradient(
                    from 0deg,
                    #b9b9b9 0deg 7deg,
                    #707070 7deg 15deg
                );

            border: 5px solid #8e8e8e;

            box-shadow:
                inset 0 0 0 8px #393939,
                inset 0 0 0 15px #171717,
                0 9px 18px rgba(0,0,0,.72),
                0 0 12px rgba(232,183,91,.10);

            transform-origin: 50% 50%;

            opacity: 0;

            transform-style: preserve-3d;
        }

        .a018-engran::before {
            content: "";

            position: absolute;
            inset: 18%;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 28%,
                    #d6d6d6,
                    #777 48%,
                    #282828 100%
                );

            border: 6px solid #292929;

            box-shadow:
                inset 0 0 9px rgba(255,255,255,.18);
        }

        .a018-engran::after {
            content: "";

            position: absolute;
            left: 50%;
            top: 50%;

            width: 23%;
            height: 23%;

            transform: translate(-50%, -50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 30%,
                    #d9d9d9,
                    #606060 55%,
                    #1d1d1d
                );

            border: 4px solid #222;
        }

        .a018-centro {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 10px;
            height: 10px;

            transform:
                translate(-50%, -50%);

            border-radius: 50%;

            background: #e4b65f;

            box-shadow:
                0 0 8px rgba(255,214,126,.55);

            z-index: 5;
        }

        /*
        Los engranes están cerca y realmente se tocan.
        */

        .a018-e1 {
            width: 190px;
            height: 190px;

            left: 15px;
            top: 105px;
        }

        .a018-e2 {
            width: 145px;
            height: 145px;

            left: 150px;
            top: 20px;
        }

        .a018-e3 {
            width: 175px;
            height: 175px;

            left: 260px;
            top: 120px;
        }

        .a018-e4 {
            width: 125px;
            height: 125px;

            left: 395px;
            top: 30px;
        }

        .a018-energia {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 18px;
            height: 18px;

            border-radius: 50%;

            background: #fff3bd;

            box-shadow:
                0 0 10px #fff1a8,
                0 0 28px #e3ae4e,
                0 0 60px rgba(226,166,61,.65);

            opacity: 0;

            z-index: 22;
        }

        .a018-anuncio {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.65)
                rotate(-18deg);

            opacity: 0;

            z-index: 30;

            color: #f5f5f5;

            transform-origin: 50% 50%;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 22px rgba(225,181,92,.55);
        }

        .a018-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a018-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #dfdfdf;

            text-shadow:
                0 6px 0 #555,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(222,183,102,.42);
        }

        .a018-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a018-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #fff2bf;

            box-shadow:
                0 0 8px #fff2bf,
                0 0 18px #dfa94f;

            opacity: 0;

            z-index: 40;
        }
    `;

    contenedor.appendChild(estilo);

    const luz =
        contenedor.querySelector(".a018-luz");

    const e1 =
        contenedor.querySelector(".a018-e1");

    const e2 =
        contenedor.querySelector(".a018-e2");

    const e3 =
        contenedor.querySelector(".a018-e3");

    const e4 =
        contenedor.querySelector(".a018-e4");

    const energia =
        contenedor.querySelector(".a018-energia");

    const anuncio =
        contenedor.querySelector(".a018-anuncio");

    const destellosContenedor =
        contenedor.querySelector(".a018-destellos");

    /*
    ============================================================
    1. LA MÁQUINA DESPIERTA
    ============================================================
    */

    await luz.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.45)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1.05)"
            },
            {
                opacity: .45,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. ENTRAN LOS ENGRANES, YA CERCA
    ============================================================
    */

    const entradas = [
        [e1, -360, 40, -250],
        [e2, 250, -230, 220],
        [e3, 330, 250, -220],
        [e4, 380, -190, 240]
    ];

    await Promise.all(
        entradas.map(([el, x, y, rotacion], i) =>
            el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(${x}px,${y}px)
                             rotate(${rotacion}deg)
                             scale(.55)`
                    },
                    {
                        opacity: 1,
                        transform:
                            "translate(0,0) rotate(0deg) scale(1)"
                    }
                ],
                {
                    duration:
                        850 + i * 100,
                    delay:
                        i * 120,
                    easing:
                        "cubic-bezier(.2,.85,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    3. EL PRIMER ENGRANE ARRANCA
    ============================================================
    */

    await e1.animate(
        [
            {
                transform:
                    "rotate(0deg)"
            },
            {
                transform:
                    "rotate(720deg)"
            }
        ],
        {
            duration: 1500,
            easing: "linear",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. EL PRIMERO MUEVE AL SEGUNDO
    ============================================================
    */

    await Promise.all([
        e1.animate(
            [
                { transform: "rotate(720deg)" },
                { transform: "rotate(1080deg)" }
            ],
            {
                duration: 750,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        e2.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(-480deg)" }
            ],
            {
                duration: 750,
                easing: "linear",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    5. EL SEGUNDO MUEVE AL TERCERO
    ============================================================
    */

    await Promise.all([
        e2.animate(
            [
                { transform: "rotate(-480deg)" },
                { transform: "rotate(-840deg)" }
            ],
            {
                duration: 700,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        e3.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(420deg)" }
            ],
            {
                duration: 700,
                easing: "linear",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    6. EL TERCERO MUEVE AL CUARTO
    ============================================================
    */

    await Promise.all([
        e3.animate(
            [
                { transform: "rotate(420deg)" },
                { transform: "rotate(780deg)" }
            ],
            {
                duration: 700,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        e4.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(-540deg)" }
            ],
            {
                duration: 700,
                easing: "linear",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    7. LA ENERGÍA RECORRE LA CADENA
    ============================================================
    */

    const puntos = [
        [-165, 110],
        [-5, 55],
        [105, 125],
        [165, 40]
    ];

    for (const [x, y] of puntos) {

        await energia.animate(
            [
                {
                    opacity: 0,
                    left: "50%",
                    top: "50%",
                    transform:
                        "translate(-50%,-50%) scale(.4)"
                },
                {
                    opacity: 1,
                    left:
                        `calc(50% + ${x}px)`,
                    top:
                        `calc(50% + ${y}px)`,
                    transform:
                        "translate(-50%,-50%) scale(1.25)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(2)"
                }
            ],
            {
                duration: 420,
                easing: "ease-in-out",
                fill: "forwards"
            }
        ).finished;
    }

    /*
    ============================================================
    8. EL ÚLTIMO ENGRANE IMPULSA EL ANUNCIO
    ============================================================
    */

    await e4.animate(
        [
            {
                transform:
                    "rotate(-540deg)"
            },
            {
                transform:
                    "rotate(-900deg)"
            }
        ],
        {
            duration: 800,
            easing: "linear",
            fill: "forwards"
        }
    ).finished;

    /*
    El anuncio aparece como si saliera del engranaje:
    entra girando y se endereza.
    */

    await anuncio.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.25) rotate(-180deg)"
            },
            {
                opacity: .65,
                transform:
                    "translate(-50%,-50%) scale(.72) rotate(-75deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.07) rotate(8deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(0deg)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.16,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    9. DESTELLOS DEL MECANISMO
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 18; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a018-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 20;

            const distancia =
                230 + (i % 4) * 55;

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
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x * 1.25}px),
                                calc(-50% + ${y * 1.25}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        850 + (i % 4) * 70,
                    delay:
                        i * 22,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 1100));

    /*
    ============================================================
    10. SALIDA
    ============================================================
    */

    await Promise.all([
        anuncio.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1) rotate(0deg)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.12) rotate(12deg)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        Promise.all(
            [e1, e2, e3, e4].map((el, i) =>
                el.animate(
                    [
                        { opacity: 1 },
                        {
                            opacity: 0,
                            transform:
                                `translate(
                                    ${(i % 2 ? 1 : -1) * (90 + i * 35)}px,
                                    ${-80 - i * 25}px
                                 )
                                 rotate(${i % 2 ? 180 : -180}deg)
                                 scale(.45)`
                        }
                    ],
                    {
                        duration:
                            800 + i * 70,
                        delay:
                            i * 50,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished
            )
        )
    ]);

    await new Promise(resolve => setTimeout(resolve, 500));
}
