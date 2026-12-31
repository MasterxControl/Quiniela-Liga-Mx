export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A017 — DOMINÓS CAYENDO 🁢
    Una fila de dominós cae en cadena.
    La caída recorre una figura con la silueta del número
    y, al terminar, revela la presentación.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a017-contenedor">

            <div class="a017-luz"></div>

            <div class="a017-dominos"></div>

            <div class="a017-brillo"></div>

            <div class="a017-presentacion">
                <div class="a017-titulo">JORNADA</div>
                <div class="a017-numero">${numeroJornada}</div>
                <div class="a017-subtitulo">Liga MX</div>
            </div>

            <div class="a017-destellos"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a017-contenedor {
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
                    circle at 50% 48%,
                    #3a3027 0%,
                    #211b18 38%,
                    #0d0b0a 75%,
                    #030303 100%
                );
        }

        .a017-luz {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 70%;
            height: 60%;

            transform:
                translate(-50%, -50%)
                scale(.55);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(221,177,104,.20),
                    rgba(139,99,49,.07) 45%,
                    transparent 72%
                );

            filter: blur(20px);
            opacity: 0;
        }

        .a017-dominos {
            position: absolute;
            inset: 0;
            z-index: 15;
            transform-style: preserve-3d;
        }

        .a017-domino {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 24px;
            height: 62px;

            border-radius: 4px;

            box-sizing: border-box;

            background:
                linear-gradient(
                    100deg,
                    #3d2817 0%,
                    #8d6132 35%,
                    #c69a58 52%,
                    #67451f 82%,
                    #2d1c10 100%
                );

            border: 1px solid rgba(255,220,158,.62);

            box-shadow:
                inset 2px 0 4px rgba(255,255,255,.22),
                inset -3px 0 5px rgba(0,0,0,.45),
                0 5px 10px rgba(0,0,0,.55);

            transform-origin: 50% 100%;
            opacity: 0;

            transform-style: preserve-3d;
        }

        .a017-domino::before,
        .a017-domino::after {
            content: "";
            position: absolute;
            left: 50%;

            width: 5px;
            height: 5px;

            border-radius: 50%;

            transform: translateX(-50%);

            background: #f2d28e;

            box-shadow:
                0 0 5px rgba(255,221,151,.45);
        }

        .a017-domino::before {
            top: 13px;
        }

        .a017-domino::after {
            bottom: 13px;
        }

        .a017-brillo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 600px;
            height: 390px;

            transform:
                translate(-50%, -50%)
                scale(.55);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,219,150,.25),
                    rgba(197,146,70,.06) 45%,
                    transparent 72%
                );

            filter: blur(18px);
            opacity: 0;
            z-index: 10;
        }

        .a017-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.78);

            opacity: 0;
            z-index: 30;

            color: #fff4d7;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 22px rgba(224,177,97,.58);
        }

        .a017-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a017-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #e4b967;

            text-shadow:
                0 6px 0 #70491f,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(239,190,102,.48);
        }

        .a017-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a017-destello {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #fff1bd;

            box-shadow:
                0 0 8px #fff1bd,
                0 0 18px #dca85b;

            opacity: 0;
            z-index: 40;
        }
    `;

    contenedor.appendChild(estilo);

    const luz =
        contenedor.querySelector(".a017-luz");

    const dominosContenedor =
        contenedor.querySelector(".a017-dominos");

    const brillo =
        contenedor.querySelector(".a017-brillo");

    const presentacion =
        contenedor.querySelector(".a017-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a017-destellos");

    /*
    ------------------------------------------------------------
    SILUETA DEL NÚMERO
    ------------------------------------------------------------
    */

    const canvas = document.createElement("canvas");

    canvas.width = 900;
    canvas.height = 430;

    const ctx =
        canvas.getContext(
            "2d",
            { willReadFrequently: true }
        );

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.font = "900 300px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";

    ctx.fillText(
        String(numeroJornada),
        canvas.width / 2,
        canvas.height / 2 + 8
    );

    const pixels =
        ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;

    const paso = 43;
    const objetivos = [];

    for (
        let y = 20;
        y < canvas.height - 20;
        y += paso
    ) {

        for (
            let x = 20;
            x < canvas.width - 20;
            x += paso
        ) {

            const index =
                (y * canvas.width + x) * 4;

            if (pixels[index + 3] > 120) {

                objetivos.push({
                    x: x - canvas.width / 2,
                    y: y - canvas.height / 2
                });

            }
        }
    }

    const maxDominos = 85;

    let seleccionados = objetivos;

    if (objetivos.length > maxDominos) {

        seleccionados = [];

        const salto =
            objetivos.length / maxDominos;

        for (
            let i = 0;
            i < maxDominos;
            i++
        ) {

            seleccionados.push(
                objetivos[
                    Math.floor(i * salto)
                ]
            );
        }
    }

    /*
    ------------------------------------------------------------
    CREAR DOMINÓS
    ------------------------------------------------------------
    */

    const dominos = [];

    seleccionados.forEach((objetivo, i) => {

        const domino =
            document.createElement("span");

        domino.className = "a017-domino";

        dominosContenedor.appendChild(domino);

        dominos.push({
            elemento: domino,
            objetivo,
            indice: i
        });
    });

    /*
    ------------------------------------------------------------
    1. LUZ INICIAL
    ------------------------------------------------------------
    */

    await luz.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.5)"
            },
            {
                opacity: .75,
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
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    2. DOMINÓS APARECEN EN UNA RUTA
    ------------------------------------------------------------
    */

    await Promise.all(
        dominos.map(({ elemento, indice }) => {

            const angulo =
                (indice * 149) % 360;

            const distancia =
                320 + (indice % 8) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .65;

            const giro =
                (indice % 2 === 0 ? 1 : -1) *
                (25 + (indice % 5) * 12);

            elemento.style.left = "50%";
            elemento.style.top = "50%";

            return elemento.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(-50%,-100%)
                             translate3d(${x}px,${y}px,0)
                             rotateX(0deg)
                             rotateY(${giro}deg)
                             rotateZ(${giro}deg)
                             scale(.7)`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(-50%,-100%)
                             translate3d(${x * .8}px,${y * .8}px,0)
                             rotateX(0deg)
                             rotateY(${giro * .5}deg)
                             rotateZ(${giro * .5}deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        650 + (indice % 6) * 60,
                    delay:
                        (indice % 13) * 28,
                    easing:
                        "cubic-bezier(.2,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 250));

    /*
    ------------------------------------------------------------
    3. LOS DOMINÓS SE COLOCAN EN EL NÚMERO
    ------------------------------------------------------------
    */

    await Promise.all(
        dominos.map(({ elemento, objetivo, indice }) => {

            const aproximacionX =
                objetivo.x +
                (indice % 2 === 0 ? 1 : -1) *
                (90 + (indice % 4) * 16);

            const aproximacionY =
                objetivo.y -
                50 -
                (indice % 3) * 18;

            return elemento.animate(
                [
                    {
                        opacity: 1,
                        transform:
                            "translate(-50%,-100%) rotateX(0deg) scale(1)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-100%)
                             translate(${aproximacionX}px,${aproximacionY}px)
                             rotateX(0deg)
                             rotateZ(${indice % 2 ? -7 : 7}deg)
                             scale(1)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-100%)
                             translate(${objetivo.x}px,${objetivo.y}px)
                             rotateX(0deg)
                             rotateZ(0deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        780 + (indice % 6) * 55,
                    delay:
                        indice * 22,
                    easing:
                        "cubic-bezier(.16,.9,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    4. AHORA SÍ: LA CAÍDA EN CADENA
    ------------------------------------------------------------
    Cada dominó cae uno detrás de otro.
    */

    await Promise.all(
        dominos.map(({ elemento, indice }) => {

            return elemento.animate(
                [
                    {
                        transform:
                            `translate(-50%,-100%)
                             translate(${dominos[indice].objetivo.x}px,
                                       ${dominos[indice].objetivo.y}px)
                             rotateZ(0deg)`
                    },
                    {
                        transform:
                            `translate(-50%,-100%)
                             translate(${dominos[indice].objetivo.x}px,
                                       ${dominos[indice].objetivo.y + 7}px)
                             rotateZ(48deg)`
                    },
                    {
                        transform:
                            `translate(-50%,-100%)
                             translate(${dominos[indice].objetivo.x}px,
                                       ${dominos[indice].objetivo.y + 12}px)
                             rotateZ(82deg)`
                    }
                ],
                {
                    duration: 270,
                    delay: indice * 34,
                    easing: "cubic-bezier(.2,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    5. EL NÚMERO TERMINA DE REVELARSE
    ------------------------------------------------------------
    */

    await brillo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.55)"
            },
            {
                opacity: .85,
                transform:
                    "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: .35,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    6. PRESENTACIÓN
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
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    7. DESTELLOS
    ------------------------------------------------------------
    */

    const destellos = [];

    for (let i = 0; i < 16; i++) {

        const d =
            document.createElement("span");

        d.className = "a017-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 22.5;

            const distancia =
                220 + (i % 4) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .6;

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
                        800 + (i % 4) * 70,
                    delay:
                        i * 25,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 950));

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
            dominos.map(({ elemento, indice }) =>
                elemento.animate(
                    [
                        {
                            opacity: 1
                        },
                        {
                            opacity: 0,
                            transform:
                                `translate(-50%,-100%)
                                 translate(
                                    ${(indice % 2 ? 1 : -1) * (70 + indice * 3)}px,
                                    ${-100 - (indice % 5) * 30}px
                                 )
                                 rotateZ(${indice % 2 ? 70 : -70}deg)
                                 scale(.25)`
                        }
                    ],
                    {
                        duration:
                            750 + (indice % 5) * 55,
                        delay:
                            (indice % 10) * 18,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished
            )
        )
    ]);

    await new Promise(resolve => setTimeout(resolve, 500));
}
