export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A018 — ENGRANES GIRANDO ⚙️
    Engranes metálicos aparecen, giran y se acoplan.
    El movimiento mecánico converge hasta formar la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a018-contenedor">

            <div class="a018-luz"></div>

            <div class="a018-engranes"></div>

            <div class="a018-nucleo"></div>

            <div class="a018-presentacion">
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
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at 50% 50%,
                    #353535 0%,
                    #1d1d1d 38%,
                    #090909 76%,
                    #020202 100%
                );
        }

        .a018-luz {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 70%;
            height: 65%;

            transform:
                translate(-50%, -50%)
                scale(.5);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(214,172,91,.17),
                    rgba(135,105,52,.06) 45%,
                    transparent 72%
                );

            filter: blur(20px);
            opacity: 0;
        }

        .a018-engranes {
            position: absolute;
            inset: 0;
            z-index: 15;
        }

        .a018-engran {
            position: absolute;
            left: 50%;
            top: 50%;

            width: var(--tam);
            height: var(--tam);

            transform:
                translate(-50%, -50%)
                rotate(0deg);

            opacity: 0;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 34% 30%,
                    #e6e6e6 0%,
                    #a8a8a8 25%,
                    #686868 53%,
                    #333333 78%,
                    #171717 100%
                );

            border:
                3px solid #b8b8b8;

            box-shadow:
                inset 0 0 0 7px #454545,
                inset 0 0 0 11px #171717,
                0 8px 18px rgba(0,0,0,.7),
                0 0 12px rgba(210,180,112,.12);

            transform-style: preserve-3d;
        }

        .a018-engran::before {
            content: "";

            position: absolute;
            left: 50%;
            top: 50%;

            width: 35%;
            height: 35%;

            transform:
                translate(-50%, -50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 30%,
                    #d4d4d4,
                    #6e6e6e 55%,
                    #272727
                );

            border: 5px solid #292929;

            box-shadow:
                inset 0 0 7px rgba(255,255,255,.2);
        }

        .a018-engran::after {
            content: "";

            position: absolute;
            inset: -9px;

            border-radius: 50%;

            background:
                repeating-conic-gradient(
                    from 0deg,
                    #6d6d6d 0deg 7deg,
                    transparent 7deg 15deg
                );

            -webkit-mask:
                radial-gradient(
                    circle,
                    transparent 0 43%,
                    #000 44% 100%
                );

            mask:
                radial-gradient(
                    circle,
                    transparent 0 43%,
                    #000 44% 100%
                );
        }

        .a018-engran-1 {
            --tam: 190px;
            margin-left: -155px;
            margin-top: -55px;
        }

        .a018-engran-2 {
            --tam: 145px;
            margin-left: 105px;
            margin-top: -105px;
        }

        .a018-engran-3 {
            --tam: 125px;
            margin-left: 125px;
            margin-top: 80px;
        }

        .a018-engran-4 {
            --tam: 105px;
            margin-left: -95px;
            margin-top: 125px;
        }

        .a018-engran-5 {
            --tam: 92px;
            margin-left: -225px;
            margin-top: 75px;
        }

        .a018-engran-6 {
            --tam: 82px;
            margin-left: 0;
            margin-top: -180px;
        }

        .a018-nucleo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 22px;
            height: 22px;

            transform:
                translate(-50%, -50%)
                scale(.1);

            border-radius: 50%;

            background: #fff6d2;

            box-shadow:
                0 0 12px #fff3b0,
                0 0 30px #e4b65e,
                0 0 65px rgba(207,154,55,.65);

            opacity: 0;
            z-index: 20;
        }

        .a018-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;

            transform:
                translate(-50%, -50%)
                scale(.76);

            opacity: 0;
            z-index: 30;

            text-align: center;

            color: #eeeeee;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 20px rgba(214,174,92,.45);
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

            color: #d9d9d9;

            text-shadow:
                0 6px 0 #565656,
                0 10px 22px rgba(0,0,0,.9),
                0 0 28px rgba(218,183,103,.38);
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

            background: #fff3c6;

            box-shadow:
                0 0 8px #fff3c6,
                0 0 18px #dcae58;

            opacity: 0;
            z-index: 40;
        }
    `;

    contenedor.appendChild(estilo);

    const engranesContenedor =
        contenedor.querySelector(".a018-engranes");

    const luz =
        contenedor.querySelector(".a018-luz");

    const nucleo =
        contenedor.querySelector(".a018-nucleo");

    const presentacion =
        contenedor.querySelector(".a018-presentacion");

    const nombres =
        [
            ".a018-engran-1",
            ".a018-engran-2",
            ".a018-engran-3",
            ".a018-engran-4",
            ".a018-engran-5",
            ".a018-engran-6"
        ];

    const engranes = nombres.map(nombre => {

        const el =
            document.createElement("span");

        el.className =
            "a018-engran " +
            nombre.replace(".a018-", "");

        engranesContenedor.appendChild(el);

        return el;
    });

    /*
    ------------------------------------------------------------
    1. LUZ MECÁNICA
    ------------------------------------------------------------
    */

    await luz.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.45)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) scale(1.05)"
            },
            {
                opacity: .4,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    2. LOS ENGRANES ENTRAN GIRANDO
    ------------------------------------------------------------
    */

    await Promise.all(
        engranes.map((el, i) => {

            const angulo =
                (i * 137.5) % 360;

            const distancia =
                390 + (i % 3) * 75;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .62;

            const rotacion =
                i % 2 === 0 ? -270 : 270;

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x}px,${y}px)
                             rotate(${rotacion}deg)
                             scale(.55)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x * .8}px,${y * .8}px)
                             rotate(${rotacion * .35}deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        950 + i * 90,
                    delay:
                        i * 90,
                    easing:
                        "cubic-bezier(.2,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    3. LOS ENGRANES SE ACOPLAN Y COMIENZAN A GIRAR
    ------------------------------------------------------------
    */

    const duracionGiro = 2400;

    const sentidos = [
        1, -1, 1, -1, 1, -1
    ];

    await Promise.all(
        engranes.map((el, i) => {

            const vueltas =
                sentidos[i] * 720;

            return el.animate(
                [
                    {
                        transform:
                            "translate(-50%,-50%) rotate(0deg)"
                    },
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${vueltas}deg)`
                    }
                ],
                {
                    duration: duracionGiro,
                    delay: i * 40,
                    easing: "linear",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    4. LOS ENGRANES SE DETIENEN EN SINCRONÍA
    ------------------------------------------------------------
    */

    await Promise.all(
        engranes.map((el, i) => {

            const sentido =
                sentidos[i];

            return el.animate(
                [
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${sentido * 720}deg)`
                    },
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${sentido * 770}deg)`
                    },
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${sentido * 720}deg)`
                    }
                ],
                {
                    duration: 600,
                    easing:
                        "cubic-bezier(.2,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    5. NÚCLEO CENTRAL
    ------------------------------------------------------------
    */

    await nucleo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(2.5)"
            },
            {
                opacity: .65,
                transform:
                    "translate(-50%,-50%) scale(5)"
            }
        ],
        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    6. APARECE LA JORNADA
    ------------------------------------------------------------
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.72)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.06)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1050,
            easing:
                "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    7. DESTELLOS MECÁNICOS
    ------------------------------------------------------------
    */

    const destellos = [];

    const contenedorDestellos =
        contenedor.querySelector(".a018-destellos");

    for (let i = 0; i < 18; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a018-destello";

        contenedorDestellos.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 20;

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
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x * 1.3}px),
                                calc(-50% + ${y * 1.3}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        850 + (i % 4) * 70,
                    delay:
                        i * 25,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 1000));

    /*
    ------------------------------------------------------------
    8. SALIDA
    ------------------------------------------------------------
    */

    await Promise.all([
        presentacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.1)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        Promise.all(
            engranes.map((el, i) =>
                el.animate(
                    [
                        {
                            opacity: 1
                        },
                        {
                            opacity: 0,
                            transform:
                                `translate(-50%,-50%)
                                 translate(
                                    ${(i % 2 ? 1 : -1) * (90 + i * 20)}px,
                                    ${-90 - (i % 4) * 40}px
                                 )
                                 rotate(${i % 2 ? 180 : -180}deg)
                                 scale(.35)`
                        }
                    ],
                    {
                        duration:
                            800 + (i % 4) * 70,
                        delay:
                            i * 40,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished
            )
        )
    ]);

    await new Promise(resolve => setTimeout(resolve, 500));
}
