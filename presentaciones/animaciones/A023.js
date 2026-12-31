export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A023 — ESTRELLAS ✨
    El cielo aparece oscuro.
    Una estrella enciende a otra, luego otra y otra...
    Las estrellas recorren la pantalla hasta formar una
    constelación alrededor del número.
    Finalmente la constelación se ilumina y revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a023-contenedor">

            <div class="a023-cielo"></div>
            <div class="a023-brillo-central"></div>

            <div class="a023-estrellas"></div>

            <div class="a023-constelacion">
                <i class="a023-linea l1"></i>
                <i class="a023-linea l2"></i>
                <i class="a023-linea l3"></i>
                <i class="a023-linea l4"></i>
                <i class="a023-linea l5"></i>
                <i class="a023-linea l6"></i>
            </div>

            <div class="a023-presentacion">
                <div class="a023-titulo">JORNADA</div>
                <div class="a023-numero">${numeroJornada}</div>
                <div class="a023-subtitulo">Liga MX</div>
            </div>

            <div class="a023-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a023-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                radial-gradient(
                    ellipse at 50% 48%,
                    #152342 0%,
                    #091225 35%,
                    #030713 72%,
                    #010205 100%
                );

            font-family: Arial, sans-serif;
        }

        .a023-cielo {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    circle at 50% 48%,
                    rgba(134,174,255,.18),
                    transparent 38%
                );

            opacity: 0;
        }

        .a023-brillo-central {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 600px;
            height: 430px;

            transform:
                translate(-50%,-50%)
                scale(.3);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(150,188,255,.25),
                    rgba(79,121,200,.06) 48%,
                    transparent 72%
                );

            filter: blur(22px);

            opacity: 0;
        }

        .a023-estrellas {
            position: absolute;
            inset: 0;

            z-index: 15;
        }

        .a023-estrella {
            position: absolute;

            left: 50%;
            top: 50%;

            width: var(--tam);
            height: var(--tam);

            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);

            border-radius: 50%;

            background: #fff9dc;

            box-shadow:
                0 0 5px #fff7d0,
                0 0 12px rgba(151,196,255,.95),
                0 0 25px rgba(109,163,255,.65);

            opacity: 0;
        }

        .a023-estrella::before,
        .a023-estrella::after {
            content: "";

            position: absolute;
            left: 50%;
            top: 50%;

            background: rgba(255,250,222,.9);

            transform:
                translate(-50%,-50%);

            border-radius: 4px;
        }

        .a023-estrella::before {
            width: 240%;
            height: 18%;
        }

        .a023-estrella::after {
            width: 18%;
            height: 240%;
        }

        .a023-constelacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 610px;
            height: 430px;

            transform:
                translate(-50%,-50%)
                scale(.7);

            z-index: 18;

            opacity: 0;
        }

        .a023-linea {
            position: absolute;

            height: 2px;

            transform-origin: left center;

            background:
                linear-gradient(
                    to right,
                    rgba(160,202,255,.05),
                    rgba(160,202,255,.75),
                    rgba(160,202,255,.05)
                );

            box-shadow:
                0 0 7px rgba(105,165,255,.5);
        }

        .a023-linea.l1 {
            width: 155px;
            left: 40px;
            top: 125px;
            transform: rotate(18deg);
        }

        .a023-linea.l2 {
            width: 175px;
            left: 180px;
            top: 175px;
            transform: rotate(-32deg);
        }

        .a023-linea.l3 {
            width: 150px;
            left: 340px;
            top: 82px;
            transform: rotate(47deg);
        }

        .a023-linea.l4 {
            width: 180px;
            left: 385px;
            top: 220px;
            transform: rotate(158deg);
        }

        .a023-linea.l5 {
            width: 145px;
            left: 220px;
            top: 320px;
            transform: rotate(-142deg);
        }

        .a023-linea.l6 {
            width: 165px;
            left: 65px;
            top: 285px;
            transform: rotate(-55deg);
        }

        .a023-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            transform:
                translate(-50%,-50%)
                scale(.35);

            opacity: 0;

            z-index: 30;

            text-align: center;

            color: #f6f7ff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 22px rgba(140,185,255,.55);
        }

        .a023-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a023-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #f0f2f7;

            text-shadow:
                0 6px 0 #69727f,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(135,186,255,.55);
        }

        .a023-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.7);
        }

        .a023-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #fffce7;

            box-shadow:
                0 0 8px #fffce7,
                0 0 20px #9cc7ff;

            opacity: 0;

            z-index: 40;
        }
    `;

    contenedor.appendChild(estilo);

    const cielo =
        contenedor.querySelector(".a023-cielo");

    const brillo =
        contenedor.querySelector(".a023-brillo-central");

    const estrellasContenedor =
        contenedor.querySelector(".a023-estrellas");

    const constelacion =
        contenedor.querySelector(".a023-constelacion");

    const presentacion =
        contenedor.querySelector(".a023-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a023-destellos");

    /*
    ============================================================
    1. NOCHE
    ============================================================
    */

    await Promise.all([
        cielo.animate(
            [
                { opacity: 0 },
                { opacity: .9 }
            ],
            {
                duration: 1000,
                fill: "forwards"
            }
        ).finished,

        brillo.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.3)"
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
                duration: 1200,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. NACEN LAS ESTRELLAS
    ============================================================
    */

    const posiciones = [
        [-285,-125,5],
        [-155,-165,8],
        [-15,-120,6],
        [125,-185,5],
        [265,-95,8],
        [185,25,6],
        [65,80,9],
        [-75,45,6],
        [-225,120,5],
        [-120,205,7],
        [20,165,5],
        [225,180,7],
        [295,95,5],
        [-300,30,4],
        [300,-170,4],
        [5,-220,4],
        [-25,245,5],
        [155,230,4]
    ];

    for (let i = 0; i < posiciones.length; i++) {

        const [x, y, tam] =
            posiciones[i];

        const estrella =
            document.createElement("span");

        estrella.className =
            "a023-estrella";

        estrella.style.setProperty(
            "--tam",
            `${tam}px`
        );

        estrella.style.transform =
            `translate(
                ${x}px,
                ${y}px
            ) scale(.1)`;

        estrellasContenedor.appendChild(estrella);

        await estrella.animate(
            [
                {
                    opacity: 0,
                    transform:
                        `translate(${x}px,${y}px) scale(.1)`
                },
                {
                    opacity: 1,
                    transform:
                        `translate(${x}px,${y}px) scale(1.5)`
                },
                {
                    opacity: .85,
                    transform:
                        `translate(${x}px,${y}px) scale(1)`
                }
            ],
            {
                duration: 280,
                delay: i * 65,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished;
    }

    /*
    ============================================================
    3. CONSTELACIÓN
    ============================================================
    */

    await constelacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.5)"
            },
            {
                opacity: 1,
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
    ============================================================
    4. ESTRELLAS SE ACERCAN AL CENTRO
    ============================================================
    */

    const estrellas =
        [...estrellasContenedor.children];

    await Promise.all(
        estrellas.map((estrella, i) => {

            const angulo =
                i * 20;

            const radio =
                270 + (i % 4) * 35;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * radio;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * radio * .68;

            return estrella.animate(
                [
                    {
                        transform:
                            `translate(${posiciones[i][0]}px,${posiciones[i][1]}px) scale(1)`
                    },
                    {
                        transform:
                            `translate(${x}px,${y}px) scale(1.25)`
                    },
                    {
                        transform:
                            `translate(${x}px,${y}px) scale(1)`
                    }
                ],
                {
                    duration:
                        1100 + (i % 5) * 70,
                    delay:
                        i * 25,
                    easing:
                        "cubic-bezier(.2,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    5. LA CONSTELACIÓN ILUMINA EL CENTRO
    ============================================================
    */

    await brillo.animate(
        [
            {
                opacity: .45,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: .9,
                transform:
                    "translate(-50%,-50%) scale(1.35)"
            },
            {
                opacity: .55,
                transform:
                    "translate(-50%,-50%) scale(1.1)"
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
    6. JORNADA APARECE ENTRE LAS ESTRELLAS
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.18)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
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
    7. DESTELLOS
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 24; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a023-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 15;

            const distancia =
                210 + (i % 5) * 60;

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
                                calc(-50% + ${x * .4}px),
                                calc(-50% + ${y * .4}px)
                             )
                             scale(1.3)`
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
                        850 + (i % 4) * 70,
                    delay:
                        i * 18,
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
    8. SALIDA
    ============================================================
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
                        "translate(-50%,-50%) scale(1.12)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        constelacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.25)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished
    ]);

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
